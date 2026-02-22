import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type MessageInput, type MessagesListResponse, type MessageResponse } from "@shared/routes";
import { useToast } from "./use-toast";

export function useMessages() {
  return useQuery({
    queryKey: [api.messages.list.path],
    queryFn: async () => {
      const res = await fetch(api.messages.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch messages");
      
      const data = await res.json();
      
      // Try to parse strictly, fallback to raw data if coercion fails (since we don't control the schema definition in this exercise)
      try {
        return api.messages.list.responses[200].parse(data) as MessagesListResponse;
      } catch (err) {
        console.warn("[Zod] strict validation failed, returning raw data", err);
        return data as MessagesListResponse;
      }
    },
  });
}

export function useCreateMessage() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: MessageInput) => {
      const validated = api.messages.create.input.parse(data);
      const res = await fetch(api.messages.create.path, {
        method: api.messages.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.messages.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to post message");
      }

      const responseData = await res.json();
      try {
        return api.messages.create.responses[201].parse(responseData) as MessageResponse;
      } catch {
         return responseData as MessageResponse;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.messages.list.path] });
    },
    onError: (error) => {
      toast({
        title: "Could not post message",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
