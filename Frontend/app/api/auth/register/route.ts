import axios from 'axios'
import { NextRequest, NextResponse } from 'next/server'

import { LoginRequest, LoginResponse } from '@/types/auth'

const API_URL = process.env.API_URL || 'http://localhost:8000/api/v1'

export async function POST(request: NextRequest) {
  try {
    const body: LoginRequest = await request.json()
    const response = await axios.post<LoginResponse>(
      `${API_URL}/auth/register`,
      body
    )

    const nextResponse = NextResponse.json({ message: 'Account created' })
    nextResponse.cookies.set('access_token', response.data.access_token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: response.data.expires_in,
    })

    return nextResponse
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 409) {
      return NextResponse.json(
        { message: 'Username already exists' },
        { status: 409 }
      )
    }

    console.error('Register API error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
