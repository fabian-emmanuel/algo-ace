
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { updateLlmAction } from "@/app/actions/llm";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Save, Loader2 } from "lucide-react";

const formSchema = z.object({
  apiKey: z.string().min(1, { message: "API Key is required." }),
});

type FormData = z.infer<typeof formSchema>;

export function LlmForm() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      apiKey: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const result = await updateLlmAction(data);
      if (result.success) {
        toast({
          title: "API Key Saved",
          description: "Your LLM API key has been configured for this session.",
          variant: "default",
        });
        form.reset({ apiKey: "" });
      } else {
        toast({
          title: "Save Failed",
          description: result.message,
          variant: "destructive",
        });
      }
    } catch (e: any) {
      toast({
        title: "Error",
        description: e.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 max-w-md">
        <FormField
          control={form.control}
          name="apiKey"
          render={({ field }) => (
            <FormItem>
              <FormLabel>API Key</FormLabel>
              <FormControl>
                <Input type="password" placeholder="******************" {...field} />
              </FormControl>
               <FormDescription>
                Your API key is only stored for the current session and is not saved on any server.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={loading} className="">
          {loading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
           ) : (
            <Save className="mr-2 h-4 w-4" />
           )}
          Save Key
        </Button>
      </form>
    </Form>
  );
}
