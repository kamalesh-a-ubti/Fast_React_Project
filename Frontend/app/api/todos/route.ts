import axios from 'axios'
import { NextRequest, NextResponse } from 'next/server'
import { TodoCreate } from '@/types/todo'

const API_URL = process.env.API_URL || 'http://localhost:8000/api/v1'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function GET(request: NextRequest) {
  const token = request.cookies.get('access_token')?.value
  if (!token) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }

  try {
    const response = await axios.get(`${API_URL}/todos`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    return NextResponse.json(response.data, {
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    })
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }
    console.error('API error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  const token = request.cookies.get('access_token')?.value
  if (!token) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }

  try {
    const todoData: TodoCreate = await request.json()
    const response = await axios.post(`${API_URL}/todos`, todoData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    return NextResponse.json(response.data, { status: 201 })
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }
    console.error('API error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
