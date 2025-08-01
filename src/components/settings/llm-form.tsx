
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState, useEffect } from "react";
import { updateLlmAction } from "@/app/actions/llm";
import { getLlmCredentials } from "@/services/llm-service";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  model: z.string().min(1, { message: "Model is required." }),
});

type FormData = z.infer<typeof formSchema>;

const models = [
    { value: "googleai/gemini-pro", label: "Gemini Pro" },
    { value: "googleai/gemini-2.0-flash", label: "Gemini 2.0 Flash" },
    { value: "googleai/gemini-1.5-flash-latest", label: "Gemini 1.5 Flash" },
    { value: "googleai/gemini-1.5-pro-latest", label: "Gemini 1.5 Pro" },
];

export function LlmForm() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      apiKey: "",
      model: "",
    },
  });

  useEffect(() => {
    const creds = getLlmCredentials();
    if (creds) {
        form.reset({
            apiKey: creds.apiKey,
            model: creds.model,
        });
    }
  }, [form]);


  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const result = await updateLlmAction(data);
      if (result.success) {
        toast({
          title: "Settings Saved",
          description: "Your LLM settings have been configured for this session.",
          variant: "default",
        });
      } else {
        toast({
          title: "Save Failed",
          // @ts-ignore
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
        <FormField
          control={form.control}
          name="model"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Model</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a model" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {models.map((model) => (
                    <SelectItem key={model.value} value={model.value}>
                      {model.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormDescription>
                The generative model to use for AI tasks.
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
          Save Settings
        </Button>
      </form>
    </Form>
  );
}
