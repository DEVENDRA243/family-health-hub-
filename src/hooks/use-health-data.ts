import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import type { Member, Medicine, Dose, Checkup, Report, FamilyInfo } from '@/types/health';
import { useAuth } from './use-auth';
import { format } from 'date-fns';
import { decrementMedicineStock, incrementMedicineStock } from './use-medicine-stock';

// --- Family Info ---
export const useFamilyInfo = () => {
  const { user } = useAuth();
  return useQuery({
    queryKey: ['family-info', user?.id],
    queryFn: async () => {
      if (!user) return null;

      // 1. Find the family ID this user belongs to
      // We also check if their email is synced for emergency alerts
      const { data: memberData, error: memberError } = await supabase
        .from('members')
        .select('id, family_id, email')
        .eq('user_id', user.id)
        .order('id', { ascending: false })
        .limit(1);

      if (memberError) throw memberError;
      const member = memberData?.[0];

      // Sync email if missing (self-healing)
      if (member && !member.email && user.email) {
        await supabase
          .from('members')
          .update({ email: user.email })
          .eq('id', member.id);
      }

      // 2. If user is not in a family, check if they created one that hasn't linked them yet
      let familyId = member?.family_id;
      if (!familyId) {
        // If no member record, check for families created by this user
        // We use .order() and .limit(1) instead of maybeSingle() to handle multiple results gracefully
        const { data: createdFamilies, error: createdError } = await supabase
          .from('family_info')
          .select('id')
          .eq('created_by', user.id)
          .order('id', { ascending: false })
          .limit(1);

        if (createdError) throw createdError;
        familyId = createdFamilies?.[0]?.id;
      }

      if (!familyId) return null;

      // 3. Fetch full family info
      const { data, error } = await supabase
        .from('family_info')
        .select('*')
        .eq('id', familyId)
        .maybeSingle(); // We use maybeSingle() instead of single() to handle missing records gracefully

      if (error) throw error;
      return data as FamilyInfo;
    },
    enabled: !!user,
  });
};

export const useCreateFamily = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (info: { name: string; invite_code: string }) => {
      if (!user) throw new Error("Not authenticated");

      // 1. Create the family
      const { data: family, error: familyError } = await supabase
        .from('family_info')
        .insert([{ ...info, created_by: user.id }])
        .select()
        .single();

      if (familyError) throw familyError;

      // 2. Add the creator as the first member (Head)
      const gmailName = user.user_metadata?.full_name || user.email?.split('@')[0] || 'Head';
      const { error: memberError } = await supabase
        .from('members')
        .insert([{
          family_id: family.id,
          user_id: user.id,
          name: gmailName,
          email: user.email, // Capture email for emergency alerts
          age: 0,
          gender: 'other',
          conditions: [],
          status: 'connected'
        }]);

      if (memberError) throw memberError;

      return family as FamilyInfo;
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['family-info', user?.id], data);
      queryClient.invalidateQueries({ queryKey: ['family-info'] });
      queryClient.invalidateQueries({ queryKey: ['members'] });
    },
  });
};

export const useUpdateFamilyInfo = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, name, invite_code }: { id: string; name?: string; invite_code?: string }) => {
      const updateData: { name?: string; invite_code?: string } = {};
      if (name !== undefined) updateData.name = name;
      if (invite_code !== undefined) updateData.invite_code = invite_code;

      const { data, error } = await supabase
        .from('family_info')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['family-info'] });
    },
  });
};

// --- Members ---
export const useMembers = () => {
  const { data: family } = useFamilyInfo();
  return useQuery({
    queryKey: ['members', family?.id],
    queryFn: async () => {
      if (!family) return [];
      const { data, error } = await supabase
        .from('members')
        .select('*')
        .eq('family_id', family.id)
        .order('name');
      if (error) throw error;
      return data as Member[];
    },
    enabled: !!family,
  });
};

export const useAddMember = () => {
  const { data: family } = useFamilyInfo();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (member: Omit<Member, 'id' | 'family_id' | 'invite_token'>) => {
      if (!family) throw new Error("No family found");

      const inviteToken = member.status === 'invited'
        ? Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
        : null;

      const { data, error } = await supabase
        .from('members')
        .insert([{
          ...member,
          family_id: family.id,
          invite_token: inviteToken
        }])
        .select()
        .single();
      if (error) throw error;
      return data as Member;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['members'] });
    },
  });
};

export const useDeleteMember = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      // 1. Find all medicines belonging to this member to clean up their doses
      const { data: memberMedicines } = await supabase
        .from('medicines')
        .select('id')
        .eq('member_id', id);

      const medIds = memberMedicines?.map(m => m.id) || [];
      if (medIds.length > 0) {
        await supabase.from('doses').delete().in('medicine_id', medIds);
      }

      // 2. Delete medicines for this member
      await supabase.from('medicines').delete().eq('member_id', id);

      // 3. Delete checkups for this member
      await supabase.from('checkups').delete().eq('member_id', id);

      // 4. Delete reports for this member
      await supabase.from('reports').delete().eq('member_id', id);

      // 5. Finally delete the member record
      const { error } = await supabase
        .from('members')
        .delete()
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['members'] });
      queryClient.invalidateQueries({ queryKey: ['medicines'] });
      queryClient.invalidateQueries({ queryKey: ['doses'] });
      queryClient.invalidateQueries({ queryKey: ['checkups'] });
      queryClient.invalidateQueries({ queryKey: ['reports'] });
      queryClient.invalidateQueries({ queryKey: ['weekly-stats'] });
      queryClient.invalidateQueries({ queryKey: ['medicine-stats'] });
    },
  });
};

// --- Medicines ---
export const useMedicines = () => {
  const { data: family } = useFamilyInfo();
  return useQuery({
    queryKey: ['medicines', family?.id],
    queryFn: async () => {
      if (!family) return [];
      const { data, error } = await supabase
        .from('medicines')
        .select('*, members(name)')
        .eq('family_id', family.id)
        .order('name');
      if (error) throw error;
      return data;
    },
    enabled: !!family,
  });
};

export const useAddMedicine = () => {
  const { data: family } = useFamilyInfo();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (medicine: Omit<Medicine, 'id' | 'family_id'>) => {
      if (!family) throw new Error("No family found");

      // 1. Insert medicine
      const { data: medData, error: medError } = await supabase
        .from('medicines')
        .insert([{ ...medicine, family_id: family.id }])
        .select()
        .single();
      if (medError) throw medError;

      // 2. Create initial doses for today
      const today = format(new Date(), "yyyy-MM-dd");
      const doses = medicine.timings.map(timing => ({
        family_id: family.id,
        medicine_id: medData.id,
        scheduled_time: timing,
        status: 'pending',
        date: today
      }));

      await supabase.from('doses').insert(doses);

      // 3. Trigger email notification for the member
      try {
        await supabase.functions.invoke('send-emergency-email', {
          body: { record: medData, type: 'medicine' }
        });
      } catch (emailErr) {
        console.error("Failed to trigger medicine notification email:", emailErr);
      }

      return medData as Medicine;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['medicines'] });
      queryClient.invalidateQueries({ queryKey: ['doses'] });
    },
  });
};

export const useDeleteMedicine = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      // 1. Delete associated doses first to satisfy foreign key constraints
      await supabase.from('doses').delete().eq('medicine_id', id);

      // 2. Delete the medicine record
      const { error } = await supabase
        .from('medicines')
        .delete()
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['medicines'] });
      queryClient.invalidateQueries({ queryKey: ['doses'] });
      queryClient.invalidateQueries({ queryKey: ['weekly-stats'] });
      queryClient.invalidateQueries({ queryKey: ['medicine-stats'] });
    },
  });
};

// --- Doses ---
export const useDoses = (date: string) => {
  const { data: family } = useFamilyInfo();
  return useQuery({
    queryKey: ['doses', date, family?.id],
    queryFn: async () => {
      if (!family) return [];

      // 1. Fetch existing doses for this date
      const { data: existingDoses, error: dosesError } = await supabase
        .from('doses')
        .select('*, medicines(*, members(name))')
        .eq('family_id', family.id)
        .eq('date', date)
        .order('scheduled_time', { ascending: true });

      if (dosesError) throw dosesError;

      // 2. Fetch active medicines to guarantee recurring daily doses are generated
      const { data: activeMedicines, error: medsError } = await supabase
        .from('medicines')
        .select('id, timings, is_active')
        .eq('family_id', family.id)
        .eq('is_active', true);

      if (medsError) throw medsError;

      // 3. Find any active medicines/timings that do not yet have a dose record for this date
      const missingDoses: Array<{
        family_id: string;
        medicine_id: string;
        scheduled_time: string;
        status: 'pending';
        date: string;
      }> = [];

      const currentDoses = existingDoses || [];

      for (const med of activeMedicines || []) {
        if (!Array.isArray(med.timings)) continue;
        for (const timing of med.timings) {
          const exists = currentDoses.some(
            d => d.medicine_id === med.id && d.scheduled_time === timing
          );
          if (!exists) {
            missingDoses.push({
              family_id: family.id,
              medicine_id: med.id,
              scheduled_time: timing,
              status: 'pending',
              date: date,
            });
          }
        }
      }

      // 4. If missing doses exist, insert them and fetch the complete refreshed list
      if (missingDoses.length > 0) {
        const { error: insertError } = await supabase.from('doses').insert(missingDoses);
        if (!insertError) {
          const { data: refreshedDoses, error: refreshError } = await supabase
            .from('doses')
            .select('*, medicines(*, members(name))')
            .eq('family_id', family.id)
            .eq('date', date)
            .order('scheduled_time', { ascending: true });

          if (!refreshError && refreshedDoses) {
            return refreshedDoses;
          }
        }
      }

      return currentDoses;
    },
    enabled: !!family,
  });
};

export const useUpdateDoseStatus = () => {
  const queryClient = useQueryClient();
  const { data: family } = useFamilyInfo();

  return useMutation({
    mutationFn: async ({ id, status, previousStatus }: { id: string; status: Dose['status']; previousStatus?: Dose['status'] }) => {
      const { data, error } = await supabase
        .from('doses')
        .update({ status })
        .eq('id', id)
        .select('*, medicines(name, members(name))')
        .single();
      if (error) throw error;

      // Automatically sync inventory stock when dose status changes
      if (data?.medicine_id) {
        if (status === 'taken' && previousStatus !== 'taken') {
          decrementMedicineStock(data.medicine_id);
        } else if (previousStatus === 'taken' && status !== 'taken') {
          incrementMedicineStock(data.medicine_id);
        }
      }

      // If status is missed, notify the family head
      if (status === 'missed' && family) {
        const joinedMed = (data as { medicines?: { name?: string; members?: { name?: string } | null } | null })?.medicines;
        const medicineName = joinedMed?.name || 'Medicine';
        const memberName = joinedMed?.members?.name || 'A family member';

        await supabase.from('notifications').insert({
          family_id: family.id,
          user_id: family.created_by,
          title: '💊 Medicine Missed',
          message: `${memberName} missed their dose of ${medicineName}.`,
          type: 'alert'
        });
      }

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['doses'] });
      queryClient.invalidateQueries({ queryKey: ['weekly-stats'] });
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
};

export const useWeeklyStats = () => {
  const { data: family } = useFamilyInfo();
  return useQuery({
    queryKey: ['weekly-stats', family?.id],
    queryFn: async () => {
      if (!family) return [];

      const today = new Date();
      const last7Days = Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(today.getDate() - (6 - i));
        return format(d, "yyyy-MM-dd");
      });

      const { data, error } = await supabase
        .from('doses')
        .select('status, date')
        .eq('family_id', family.id)
        .in('date', last7Days);

      if (error) throw error;

      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

      return last7Days.map(date => {
        const dayDoses = data?.filter(d => d.date === date) || [];
        const d = new Date(date);
        return {
          day: dayNames[d.getDay()],
          date,
          taken: dayDoses.filter(d => d.status === 'taken').length,
          missed: dayDoses.filter(d => d.status === 'missed').length,
        };
      });
    },
    enabled: !!family,
  });
};

export const useMedicineStats = () => {
  const { data: family } = useFamilyInfo();
  return useQuery({
    queryKey: ['medicine-stats', family?.id],
    queryFn: async () => {
      if (!family) return [];

      const { data: medicines, error: medError } = await supabase
        .from('medicines')
        .select('id, name, members(name)')
        .eq('family_id', family.id);

      if (medError) throw medError;

      const { data: doses, error: doseError } = await supabase
        .from('doses')
        .select('medicine_id, status')
        .eq('family_id', family.id);

      if (doseError) throw doseError;

      return medicines.map(med => {
        const medDoses = doses?.filter(d => d.medicine_id === med.id) || [];
        const taken = medDoses.filter(d => d.status === 'taken').length;
        const missed = medDoses.filter(d => d.status === 'missed').length;
        const evaluated = taken + missed;

        // Adherence is measured from due/completed doses (taken vs missed).
        // If all scheduled doses are currently pending/upcoming, default to 100% (on track).
        const adherence = evaluated > 0 ? Math.round((taken / evaluated) * 100) : 100;

        return {
          id: med.id,
          name: med.name,
          memberName: (med.members as { name?: string } | null)?.name || 'Unknown',
          adherence,
          total: evaluated > 0 ? evaluated : medDoses.length,
          taken,
          missed
        };
      });
    },
    enabled: !!family,
  });
};

// --- Checkups ---
export const useCheckups = () => {
  const { data: family } = useFamilyInfo();
  return useQuery({
    queryKey: ['checkups', family?.id],
    queryFn: async () => {
      if (!family) return [];
      const { data, error } = await supabase
        .from('checkups')
        .select('*, members(name)')
        .eq('family_id', family.id)
        .order('scheduled_date', { ascending: true });
      if (error) throw error;
      return data;
    },
    enabled: !!family,
  });
};

export const useAddCheckup = () => {
  const { data: family } = useFamilyInfo();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (checkup: Omit<Checkup, 'id' | 'family_id'>) => {
      if (!family) throw new Error("No family found");
      const { data, error } = await supabase
        .from('checkups')
        .insert([{ ...checkup, family_id: family.id }])
        .select()
        .single();
      if (error) throw error;

      // Trigger email notification for the member
      try {
        await supabase.functions.invoke('send-emergency-email', {
          body: { record: data, type: 'checkup' }
        });
      } catch (emailErr) {
        console.error("Failed to trigger checkup notification email:", emailErr);
      }

      return data as Checkup;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['checkups'] });
    },
  });
};

export const useUpdateCheckupStatus = () => {
  const queryClient = useQueryClient();
  const { data: family } = useFamilyInfo();

  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: Checkup['status'] }) => {
      const { data, error } = await supabase
        .from('checkups')
        .update({ status })
        .eq('id', id)
        .select('*, members(name)')
        .single();
      if (error) throw error;

      // If status is missed, notify the family head
      if (status === 'missed' && family) {
        const checkupRecord = data as { title?: string; members?: { name?: string } | null };
        const checkupTitle = checkupRecord.title || 'Checkup';
        const memberName = checkupRecord.members?.name || 'A family member';

        await supabase.from('notifications').insert({
          family_id: family.id,
          user_id: family.created_by,
          title: '📅 Checkup Missed',
          message: `${memberName} missed their ${checkupTitle}.`,
          type: 'alert'
        });
      }

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['checkups'] });
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
};

export const useDeleteCheckup = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('checkups')
        .delete()
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['checkups'] });
    },
  });
};

// --- Reports ---
export const useReports = () => {
  const { data: family } = useFamilyInfo();
  return useQuery({
    queryKey: ['reports', family?.id],
    queryFn: async () => {
      if (!family) return [];
      const { data, error } = await supabase
        .from('reports')
        .select('*, members(name)')
        .eq('family_id', family.id)
        .order('uploaded_at', { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!family,
  });
};

export const useAddReport = () => {
  const { data: family } = useFamilyInfo();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ report, file }: { report: Omit<Report, 'id' | 'family_id' | 'user_id'>; file?: File }) => {
      if (!family || !user) throw new Error("No family or user found");

      let file_url = report.file_url;

      if (file) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = `${family.id}/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('reports')
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from('reports')
          .getPublicUrl(filePath);

        file_url = publicUrl;
      }

      const { data, error } = await supabase
        .from('reports')
        .insert([{ ...report, family_id: family.id, file_url, user_id: user.id }])
        .select()
        .single();
      if (error) throw error;
      return data as Report;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
    },
  });
};

export const useDeleteReport = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, fileUrl }: { id: string; fileUrl?: string }) => {
      // 1. Delete from storage if URL exists
      if (fileUrl) {
        try {
          // Extract path from public URL
          // e.g. https://.../storage/v1/object/public/reports/family-id/file-name.jpg
          const path = fileUrl.split('/reports/')[1];
          if (path) {
            await supabase.storage.from('reports').remove([path]);
          }
        } catch (err) {
          console.error("Failed to delete file from storage:", err);
        }
      }

      // 2. Delete from database
      const { error } = await supabase
        .from('reports')
        .delete()
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
    },
  });
};

// --- Emergency Alerts ---
export const useAddEmergencyAlert = () => {
  const { data: family } = useFamilyInfo();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (alert: { message: string; type: string }) => {
      if (!family || !user) throw new Error("No family or user found");

      // 1. Log the emergency alert
      const { data, error } = await supabase
        .from('emergency_alerts')
        .insert([{
          ...alert,
          family_id: family.id,
          created_at: new Date().toISOString()
        }])
        .select()
        .single();
      if (error) throw error;

      // 2. Create notifications for EVERYONE in the family except the sender
      const { data: members } = await supabase
        .from('members')
        .select('user_id')
        .eq('family_id', family.id)
        .not('user_id', 'is', null);

      if (members && members.length > 0) {
        const notifications = members
          .filter(m => m.user_id !== user.id)
          .map(m => ({
            family_id: family.id,
            user_id: m.user_id,
            title: '🚨 EMERGENCY ALERT',
            message: alert.message,
            type: 'alert'
          }));

        if (notifications.length > 0) {
          await supabase.from('notifications').insert(notifications);
        }
      }

      // 3. Trigger the Edge Function to send emails
      // This calls the 'send-emergency-email' function in Supabase
      try {
        await supabase.functions.invoke('send-emergency-email', {
          body: { record: data, sender_id: user.id } // Pass sender_id directly here
        });
      } catch (emailErr) {
        console.error("Failed to trigger emergency emails:", emailErr);
        // We don't throw here to avoid failing the whole mutation if just emails fail
      }

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
};

// --- Invitation Support ---
export const useMemberByToken = (token: string) => {
  return useQuery({
    queryKey: ['member-invite', token],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('members')
        .select('*, family_info(name)')
        .eq('invite_token', token)
        .single();
      if (error) throw error;
      return data;
    },
    enabled: !!token,
  });
};

export const useJoinFamilyByToken = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (token: string) => {
      if (!user) throw new Error("Not authenticated");

      // 1. Get the member details and the family head (created_by)
      const { data: member, error: memberError } = await supabase
        .from('members')
        .select('name, family_id, family_info(created_by)')
        .eq('invite_token', token)
        .single();

      if (memberError) throw memberError;
      const headId = (member.family_info as { created_by?: string } | null)?.created_by;

      // 2. Update the member status to connected
      const { data, error } = await supabase
        .from('members')
        .update({
          user_id: user.id,
          status: 'connected',
          email: user.email // Capture email for emergency alerts
        })
        .eq('invite_token', token)
        .select()
        .single();

      if (error) throw error;

      // 3. Create a notification EXCLUSIVELY for the family head
      if (headId) {
        await supabase.from('notifications').insert([{
          family_id: member.family_id,
          user_id: headId, // Target ONLY the Head
          title: 'New Family Member',
          message: `${member.name} has successfully joined your Family Hub!`,
          type: 'info'
        }]);
      }

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['family-info'] });
      queryClient.invalidateQueries({ queryKey: ['members'] });
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
};

export const useJoinFamilyByCode = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (code: string) => {
      if (!user) throw new Error("Not authenticated");

      // 1. Find the family by code and get the head (created_by)
      const { data: family, error: familyError } = await supabase
        .from('family_info')
        .select('id, created_by')
        .eq('invite_code', code.toUpperCase())
        .maybeSingle();

      if (familyError) throw familyError;
      if (!family) throw new Error("Invalid invite code");

      // 2. Add the user as a new member
      const gmailName = user.user_metadata?.full_name || user.email?.split('@')[0] || 'Member';
      const { data, error } = await supabase
        .from('members')
        .insert([{
          family_id: family.id,
          user_id: user.id,
          name: gmailName,
          email: user.email, // Capture email for emergency alerts
          age: 0,
          gender: 'other',
          conditions: [],
          status: 'connected'
        }])
        .select()
        .single();

      if (error) throw error;

      // 3. Create a notification EXCLUSIVELY for the family head
      await supabase.from('notifications').insert([{
        family_id: family.id,
        user_id: family.created_by, // Target ONLY the Head
        title: 'New Family Member',
        message: `${gmailName} has joined using your invite code!`,
        type: 'info'
      }]);

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['family-info'] });
      queryClient.invalidateQueries({ queryKey: ['members'] });
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
};

// --- Health Snapshot for AI Context ---
export const useHealthSnapshot = () => {
  const { data: family } = useFamilyInfo();
  const today = format(new Date(), "yyyy-MM-dd");

  return useQuery({
    queryKey: ['health-snapshot', family?.id, today],
    queryFn: async () => {
      if (!family) return null;

      // Parallel fetch for all relevant context
      const [members, doses, checkups, reports] = await Promise.all([
        supabase.from('members').select('*').eq('family_id', family.id),
        supabase.from('doses').select('*, medicines(name, members(name))').eq('family_id', family.id).eq('date', today),
        supabase.from('checkups').select('*, members(name)').eq('family_id', family.id).gte('scheduled_date', today),
        supabase.from('reports').select('*, members(name)').eq('family_id', family.id).order('uploaded_at', { ascending: false }).limit(5)
      ]);

      return {
        members: members.data || [],
        todayDoses: doses.data || [],
        upcomingCheckups: checkups.data || [],
        recentReports: reports.data || []
      };
    },
    enabled: !!family,
  });
};

// --- Notifications ---
export const useNotifications = () => {
  const { data: family } = useFamilyInfo();
  const { user } = useAuth();
  return useQuery({
    queryKey: ['notifications', family?.id, user?.id],
    queryFn: async () => {
      if (!family || !user) return [];
      const { data, error } = await supabase
        .from('notifications')
        .select('*')
        .eq('family_id', family.id)
        .eq('user_id', user.id) // ONLY fetch notifications for the current user
        .order('created_at', { ascending: false })
        .limit(10);
      if (error) throw error;
      return data;
    },
    enabled: !!family && !!user,
  });
};

export const useMarkNotificationRead = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('notifications')
        .update({ is_read: true })
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
};

export const useMarkAllNotificationsRead = () => {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  return useMutation({
    mutationFn: async () => {
      if (!user) return;
      const { error } = await supabase
        .from('notifications')
        .update({ is_read: true })
        .eq('user_id', user.id)
        .eq('is_read', false);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
};

export const useClearNotifications = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!user) throw new Error("Not authenticated");
      const { error } = await supabase
        .from('notifications')
        .delete()
        .eq('user_id', user.id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
};

export const useDeleteFamily = () => {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async (id: string) => {
      // 1. Delete all associated data for this family (Manual cleanup for reliability)
      // This is safer than relying on DB cascade if it's not perfectly configured
      await supabase.from('notifications').delete().eq('family_id', id);
      await supabase.from('emergency_alerts').delete().eq('family_id', id);
      await supabase.from('doses').delete().eq('family_id', id);
      await supabase.from('medicines').delete().eq('family_id', id);
      await supabase.from('reports').delete().eq('family_id', id);
      await supabase.from('checkups').delete().eq('family_id', id);

      // 2. Delete all members of this family
      const { error: membersError } = await supabase
        .from('members')
        .delete()
        .eq('family_id', id);

      if (membersError) throw membersError;

      // 3. Finally delete the family info record
      const { error: familyError } = await supabase
        .from('family_info')
        .delete()
        .eq('id', id);

      if (familyError) throw familyError;
    },
    onSuccess: () => {
      // Clear ALL query cache to ensure no stale data remains
      queryClient.clear();
      // Force refresh family-info state
      queryClient.setQueryData(['family-info', user?.id], null);
    },
  });
};
