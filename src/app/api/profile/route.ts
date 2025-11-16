import { NextResponse } from 'next/server';

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { name, email } = body;

    // In a real application, you would update the user in the database here.
    // For now, we'll just log the data and return a success response.
    console.log('Updating profile with:', { name, email });

    return NextResponse.json({
      success: true,
      message: 'Profile updated successfully',
      data: { name, email },
    });
  } catch (error) {
    console.error('Error updating profile:', error);
    return NextResponse.json(
      { success: false, message: 'Error updating profile' },
      { status: 500 }
    );
  }
}
