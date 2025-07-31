"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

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
import { Rocket } from "lucide-react";

const formSchema = z.object({
  apiKey: z.string().min(1, { message: "API Key is required." }),
  secretKey: z.string().min(1, { message: "Secret Key is required." }),
});

type FormData = z.infer<typeof formSchema>;

export function BrokerageForm() {
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      apiKey: "",
      secretKey: "",
    },
  });

  const onSubmit = (data: FormData) => {
    console.log("Connecting with data:", data);
    toast({
      title: "Connection Successful",
      description: "Your brokerage account has been linked.",
      variant: "default",
    });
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
                Your API key from your brokerage (e.g., Alpaca).
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="secretKey"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Secret Key</FormLabel>
              <FormControl>
                <Input type="password" placeholder="******************" {...field} />
              </FormControl>
              <FormDescription>
                Your secret key from your brokerage.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <Rocket className="mr-2 h-4 w-4" />
          Connect Brokerage
        </Button>
      </form>
    </Form>
  );
}
