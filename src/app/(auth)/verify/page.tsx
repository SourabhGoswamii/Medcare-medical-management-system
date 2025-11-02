"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useFieldArray, useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { verifySchema, type VerifyFormData, type EmergencyContact } from "@/schemas/verifyschema"
import { useState } from "react"
import { toast } from "sonner"
import { Plus, Trash2, Calendar } from "lucide-react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"

export default function VerifyPage() {
  const [isLoading, setIsLoading] = useState(false)
  const { data: session } = useSession();
  const router = useRouter();
  const uid = session?.user?.email
  const form = useForm<VerifyFormData>({
    resolver: zodResolver(verifySchema) as any,
    defaultValues: {
      uid: uid || "",
      imageUrl: "",
      dob: undefined,
      gender: undefined,
      address: "",
      phone: "",
      allergies: [],
      chronicConditions: [],
      bloodGroup: "",
      emergencyContacts: [
        { name: "", phone: "", relation: "" }
      ]
    }
  })

  const { fields, append, remove } = useFieldArray({
    name: "emergencyContacts",
    control: form.control,
  });

  async function onSubmit(data: VerifyFormData) {
    setIsLoading(true)
    try {
      const response = await fetch("/api/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Failed to verify profile")
      }

      toast.success("Profile verified successfully")
      router.push('/dashboard')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong")
    } finally {
      setIsLoading(false)
    }
  }

  const addEmergencyContact = () => {
    append({ name: "", phone: "", relation: "" });
  };

  return (
    <div className="mx-auto max-w-2xl p-8 space-y-8 bg-white rounded-xl shadow-lg my-8">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold">Complete Your Profile</h1>
        <p className="text-gray-500">Please provide your medical information to complete verification.</p>
      </div>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">UID</label>
            <div className="flex h-10 w-full rounded-md border border-input bg-muted px-3 py-2 text-sm">
              {uid || "Loading..."}
            </div>
          </div>

          <FormField
            control={form.control}
            name="imageUrl"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Profile Image URL (Optional)</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="url"
                    placeholder="https://example.com/your-image.jpg"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="dob"
            render={({ field }) => (
              <FormItem>
          <FormLabel>Date of Birth</FormLabel>
          <FormControl>
            <div className="relative">
              <Input
                type="date"
                {...field}
                className="pl-10 cursor-pointer hover:border-blue-500 transition-colors"
                value={field.value ? new Date(field.value).toISOString().split('T')[0] : ''}
                onChange={e => {
                  const date = e.target.value ? new Date(e.target.value) : undefined;
                  field.onChange(date);
                }}
              />
              <Calendar className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
            </div>
          </FormControl>
          <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="gender"
            render={({ field }) => (
              <FormItem>
          <FormLabel>Gender</FormLabel>
          <FormControl>
            <select
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2"
              {...field}
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </FormControl>
          <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="address"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Address</FormLabel>
                <FormControl>
                  <textarea
                    {...field}
                    className="w-full px-4 py-2 border rounded-lg bg-background"
                    placeholder="Enter your address"
                    rows={3}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone Number</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="tel"
                    placeholder="Enter your phone number"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="bloodGroup"
            render={({ field }) => (
              <FormItem>
          <FormLabel>Blood Group</FormLabel>
          <FormControl>
            <select
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2"
              {...field}
            >
              <option value="">Select blood group</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
            </select>
          </FormControl>
          <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="allergies"
            render={({ field }) => (
              <FormItem>
          <FormLabel>Allergies (comma separated)</FormLabel>
          <FormControl>
            <Input
              placeholder="Enter allergies or 'none'"
              {...field}
              onChange={(e) => field.onChange(e.target.value.split(',').map(s => s.trim()))}
            />
          </FormControl>
          <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="chronicConditions"
            render={({ field }) => (
              <FormItem>
          <FormLabel>Chronic Conditions (comma separated)</FormLabel>
          <FormControl>
            <Input
              placeholder="Enter conditions or 'none'"
              {...field}
              onChange={(e) => field.onChange(e.target.value.split(',').map(s => s.trim()))}
            />
          </FormControl>
          <FormMessage />
              </FormItem>
            )}
          />

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-medium">Emergency Contacts</h3>
              <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={addEmergencyContact}
              >
          <Plus className="h-4 w-4 mr-2" />
          Add Contact
              </Button>
            </div>

            {fields.map((field, index) => (
              <div key={field.id} className="space-y-4 p-4 border rounded-lg relative">
          {index > 0 && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2"
              onClick={() => remove(index)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}

          <FormField
            control={form.control}
            name={`emergencyContacts.${index}.name`}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Contact Name</FormLabel>
                <FormControl>
            <Input placeholder="Enter contact name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name={`emergencyContacts.${index}.phone`}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Contact Phone</FormLabel>
                <FormControl>
            <Input placeholder="Enter contact phone" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name={`emergencyContacts.${index}.relation`}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Relation</FormLabel>
                <FormControl>
            <Input placeholder="Enter relation" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
              </div>
            ))}
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transform transition-all duration-200 hover:scale-[1.01]"
            disabled={isLoading}
          >
            {isLoading ? "Submitting..." : "Complete Verification"}
          </Button>
        </form>
      </Form>
    </div>
  )
}