import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

type RouteParams = {
  params: Promise<{ id: string }>
}

export async function PUT(
  request: Request,
  { params }: RouteParams
) {
  try {
    const { id } = await params
    const body = await request.json()
    const job = await prisma.jobApplication.update({
      where: { id },
      data: {
        company: body.company,
        role: body.role,
        status: body.status,
        notes: body.notes,
        jobUrl: body.jobUrl,
        salary: body.salary,
        location: body.location,
      }
    })
    return NextResponse.json(job)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update job' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: Request,
  { params }: RouteParams
) {
  try {
    const { id } = await params
    await prisma.jobApplication.delete({
      where: { id }
    })
    return NextResponse.json(
      { message: 'Job deleted successfully' }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete job' },
      { status: 500 }
    )
  }
}