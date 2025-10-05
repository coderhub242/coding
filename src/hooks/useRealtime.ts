import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface UseRealtimeOptions {
  table: string;
  filter?: string;
  event?: 'INSERT' | 'UPDATE' | 'DELETE' | '*';
}

export const useRealtime = <T>({ table, filter, event = '*' }: UseRealtimeOptions) => {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let channel: any;

    const setupRealtime = () => {
      // Create channel name
      const channelName = `${table}-changes-${Math.random().toString(36).substr(2, 9)}`;
      
      channel = supabase
        .channel(channelName)
        .on(
          'postgres_changes' as any,
          {
            event,
            schema: 'public',
            table,
            filter: filter || undefined
          },
          (payload: any) => {
            console.log('Realtime update:', payload);
            
            switch (payload.eventType) {
              case 'INSERT':
                setData(prev => [...prev, payload.new as T]);
                break;
              case 'UPDATE':
                setData(prev => 
                  prev.map(item => 
                    (item as any).id === payload.new.id ? payload.new as T : item
                  )
                );
                break;
              case 'DELETE':
                setData(prev => 
                  prev.filter(item => (item as any).id !== payload.old.id)
                );
                break;
            }
          }
        )
        .subscribe((status: string) => {
          if (status === 'SUBSCRIBED') {
            console.log(`Subscribed to ${table} changes`);
          }
        });
    };

    // Initial data fetch
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        let query = supabase.from(table as any).select('*') as any;
        
        if (filter) {
          // Parse filter format: "column=eq.value"
          const [column, operator, value] = filter.split(/[=.]/);
          if (operator === 'eq') {
            query = query.eq(column, value);
          }
        }
        
        const { data: initialData, error: fetchError } = await query;
        
        if (fetchError) {
          setError(fetchError.message);
        } else {
          setData((initialData as T[]) || []);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
    setupRealtime();

    return () => {
      if (channel) {
        supabase.removeChannel(channel);
      }
    };
  }, [table, filter, event]);

  return { data, loading, error };
};

// Hook for live test updates
export const useTestUpdates = (testId?: string) => {
  return useRealtime<any>({
    table: 'tests',
    filter: testId ? `id=eq.${testId}` : undefined,
    event: '*'
  });
};

// Hook for live test results
export const useTestResults = (testId?: string) => {
  return useRealtime<any>({
    table: 'test_results',
    filter: testId ? `test_id=eq.${testId}` : undefined,
    event: 'INSERT'
  });
};

// Hook for live quiz sessions
export const useQuizSessions = (userId?: string) => {
  return useRealtime<any>({
    table: 'ai_quiz_sessions',
    filter: userId ? `user_id=eq.${userId}` : undefined,
    event: '*'
  });
};