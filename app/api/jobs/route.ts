import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const jobs = await prisma.jobApplication.findMany({
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(jobs)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch jobs' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const job = await prisma.jobApplication.create({
      data: {
        company: body.company,
        role: body.role,
        status: body.status || 'APPLIED',
        notes: body.notes,
        jobUrl: body.jobUrl,
        salary: body.salary,
        location: body.location,
      }
    })
    return NextResponse.json(job)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create job' },
      { status: 500 }
    )
  }
}
