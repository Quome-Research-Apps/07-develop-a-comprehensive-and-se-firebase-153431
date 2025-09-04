"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { generateScheduleAction } from "@/app/actions";
import { Loader2 } from "lucide-react";

const formSchema = z.object({
  medicationDescription: z
    .string()
    .min(10, "Please provide a more detailed description.")
    .max(500, "Description is too long."),
});

type MedicationFormValues = z.infer<typeof formSchema>;

interface MedicationScheduleFormProps {
  onScheduleGenerated: (scheduleString: string) => void;
}

export function MedicationScheduleForm({
  onScheduleGenerated,
}: MedicationScheduleFormProps) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<MedicationFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      medicationDescription: "",
    },
  });

  const onSubmit = (values: MedicationFormValues) => {
    startTransition(async () => {
      const result = await generateScheduleAction(values);
      if (result.error) {
        toast({
          title: "Error",
          description: result.error,
          variant: "destructive",
        });
      } else if (result.data) {
        toast({
          title: "Success",
          description: "Your new medication schedule has been generated.",
        });
        onScheduleGenerated(result.data);
      }
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="medicationDescription"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Medication Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="e.g., 'Metformin 500mg once a day in the morning, Lisinopril 10mg once daily in the morning, and a multivitamin at bedtime.'"
                  className="min-h-[120px] resize-y"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Generate Schedule
        </Button>
      </form>
    </Form>
  );
}
