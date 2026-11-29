'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import * as z from 'zod'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'

const REMEMBERED_USERNAME_KEY = 'rememberedUsername'

const loginSchema = z.object({
  username: z.string().trim().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
  confirmPassword: z.string().optional(),
})

export default function LoginPage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoadingPreference, setIsLoadingPreference] = useState(true)
  const [preferenceWarning, setPreferenceWarning] = useState('')

  const form = useForm<z.infer<typeof loginSchema>>({
    defaultValues: {
      username: '',
      password: '',
      confirmPassword: '',
    },
  })

  const { setError, setValue } = form

  useEffect(() => {
    try {
      const username = localStorage.getItem(REMEMBERED_USERNAME_KEY)
      if (username !== null) {
        const result = loginSchema.shape.username.safeParse(username)
        if (result.success) {
          setValue('username', result.data)
          setRememberMe(true)
        } else {
          localStorage.removeItem(REMEMBERED_USERNAME_KEY)
          setPreferenceWarning(
            'The saved username was invalid. Please enter it again.'
          )
        }
      }
    } catch (error) {
      console.warn('Unable to read the remembered username:', error)
      setPreferenceWarning(
        'Remember Me is unavailable. Please enter your username.'
      )
    } finally {
      setIsLoadingPreference(false)
    }
  }, [setValue])

  const onRememberMeChange = (checked: boolean) => {
    setRememberMe(checked)
    if (!checked) {
      try {
        localStorage.removeItem(REMEMBERED_USERNAME_KEY)
      } catch (error) {
        console.warn('Unable to remove the remembered username:', error)
        toast.warning(
          'Unable to remove the saved username. Clear this site\'s browser data on shared devices.'
        )
      }
    }
  }

  const onSubmit = async (values: z.infer<typeof loginSchema>) => {
    const validationResult = loginSchema.safeParse(values)
    if (!validationResult.success) {
      validationResult.error.issues.forEach((issue) => {
        const field = issue.path[0]
        if (field === 'username' || field === 'password' || field === 'confirmPassword') {
          setError(field, { message: issue.message })
        }
      })
      return
    }

    const sanitizedValues = validationResult.data

    setIsSubmitting(true)
    setSubmitError('')

    try {
      if (
        mode === 'register' &&
        sanitizedValues.password !== sanitizedValues.confirmPassword
      ) {
        setSubmitError('Password and confirm password must match')
        toast.error('Password and confirm password must match')
        return
      }

      await axios.post(
        mode === 'login' ? '/api/auth/login' : '/api/auth/register',
        {
          username: sanitizedValues.username,
          password: sanitizedValues.password,
        }
      )

      if (mode === 'login') {
        try {
          if (rememberMe) {
            localStorage.setItem(REMEMBERED_USERNAME_KEY, sanitizedValues.username)
          } else {
            localStorage.removeItem(REMEMBERED_USERNAME_KEY)
          }
        } catch (error) {
          console.warn('Unable to update the remembered username:', error)
          toast.warning(
            'Signed in, but Remember Me could not be updated. Clear this site\'s browser data on shared devices.'
          )
        }
      }

      toast.success(mode === 'login' ? 'Login successful' : 'Account created')
      router.push('/')
      router.refresh()
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        setSubmitError('Invalid username or password')
        toast.error('Invalid username or password')
      } else if (axios.isAxiosError(error) && error.response?.status === 409) {
        setSubmitError('Username already exists')
        toast.error('Username already exists')
      } else {
        setSubmitError(
          mode === 'login'
            ? 'Unable to login. Please try again.'
            : 'Unable to create account. Please try again.'
        )
        toast.error(
          mode === 'login'
            ? 'Unable to login. Please try again.'
            : 'Unable to create account. Please try again.'
        )
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container mx-auto max-w-md py-16">
      <Card>
        <CardHeader>
          <CardTitle>{mode === 'login' ? 'Login' : 'Create Account'}</CardTitle>
          <CardDescription>
            {mode === 'login'
              ? 'Sign in to continue'
              : 'Create username and password to continue'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Username</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter username"
                        autoComplete="username"
                        disabled={isLoadingPreference}
                        {...field}
                      />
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
                      <Input
                        type="password"
                        placeholder="Enter password"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {mode === 'register' ? (
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirm Password</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="Re-enter password"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ) : null}

              {mode === 'login' ? (
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="remember-me"
                    checked={rememberMe}
                    onCheckedChange={(checked) =>
                      onRememberMeChange(checked === true)
                    }
                    disabled={isSubmitting || isLoadingPreference}
                  />
                  <label htmlFor="remember-me" className="text-sm">
                    Remember Me
                  </label>
                </div>
              ) : null}

              {preferenceWarning ? (
                <p role="status" className="text-muted-foreground text-sm">
                  {preferenceWarning}
                </p>
              ) : null}

              {submitError ? (
                <p className="text-destructive-foreground text-sm">
                  {submitError}
                </p>
              ) : null}

              <Button
                type="submit"
                className="w-full"
                disabled={isSubmitting || isLoadingPreference}
              >
                {isSubmitting
                  ? mode === 'login'
                    ? 'Signing in...'
                    : 'Creating account...'
                  : mode === 'login'
                  ? 'Sign in'
                  : 'Create account'}
              </Button>

              <Button
                type="button"
                variant="outline"
                className="w-full"
                disabled={isSubmitting || isLoadingPreference}
                onClick={() => {
                  setSubmitError('')
                  form.clearErrors()
                  setMode((prev) => (prev === 'login' ? 'register' : 'login'))
                }}
              >
                {mode === 'login'
                  ? "Don't have an account? Create one"
                  : 'Already have an account? Sign in'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
