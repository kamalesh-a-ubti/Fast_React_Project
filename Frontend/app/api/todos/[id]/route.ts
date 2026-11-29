import axios from 'axios'
import { NextRequest, NextResponse } from 'next/server'
import { TodoUpdate } from '@/types/todo'

const API_URL = process.env.API_URL || 'http://localhost:8000/api/v1'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function GET(request: NextRequest) {
  const token = request.cookies.get('access_token')?.value
  if (!token) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }

  try {
    const id = request.nextUrl.pathname.split('/').pop()
    const response = await axios.get(`${API_URL}/todos/${id}`, {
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

export async function PUT(request: NextRequest) {
  const token = request.cookies.get('access_token')?.value
  if (!token) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }

  try {
    const id = request.nextUrl.pathname.split('/').pop()

    const todoData: TodoUpdate = await request.json()
    const response = await axios.put(`${API_URL}/todos/${id}`, todoData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    return NextResponse.json(response.data)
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

export async function DELETE(request: NextRequest) {
  const token = request.cookies.get('access_token')?.value
  if (!token) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }

  try {
    const id = request.nextUrl.pathname.split('/').pop()

    await axios.delete(`${API_URL}/todos/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    return new NextResponse(null, { status: 204 })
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
