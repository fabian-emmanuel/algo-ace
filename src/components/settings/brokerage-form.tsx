
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { updateBrokerageAction } from "@/app/actions/settings";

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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Rocket, Loader2 } from "lucide-react";

const formSchema = z.object({
  platform: z.enum(["mt4", "mt5"], {
    required_error: "You need to select a platform.",
  }),
  login: z.string().min(1, { message: "Login is required." }),
  password: z.string().min(1, { message: "Password is required." }),
  server: z.string().min(1, { message: "Server is required." }),
});

type FormData = z.infer<typeof formSchema>;

export function BrokerageForm() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      platform: "mt5",
      login: "",
      password: "",
      server: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const result = await updateBrokerageAction(data);
      if (result.success) {
        toast({
          title: "Connection Successful",
          description: `Your ${data.platform.toUpperCase()} account has been linked.`,
          variant: "default",
        });
      } else {
        toast({
          title: "Connection Failed",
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
          name="platform"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>Platform</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex space-x-4"
                >
                  <FormItem className="flex items-center space-x-2 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="mt5" />
                    </FormControl>
                    <FormLabel className="font-normal">
                      MT5
                    </FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-2 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="mt4" />
                    </FormControl>
                    <FormLabel className="font-normal">
                      MT4
                    </FormLabel>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="login"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Login</FormLabel>
              <FormControl>
                <Input placeholder="Your account number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="******************" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="server"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Server</FormLabel>
              <FormControl>
                <Input placeholder="e.g., MetaQuotes-Demo" {...field} />
              </FormControl>
              <FormDescription>
                The name of the server your demo account is on.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={loading} className="bg-accent hover:bg-accent/90 text-accent-foreground">
          {loading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
           ) : (
            <Rocket className="mr-2 h-4 w-4" />
           )}
          Connect Account
        </Button>
      </form>
    </Form>
  );
}
