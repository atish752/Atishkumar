import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const { username, password } = await request.json();

        if (username === "atish3477" && password === "(5^gRY59&--)<L%") {
            // In a real app, we would return a JWT token or set a session cookie.
            // For this simple implementation, we just return success and let the client handle state.
            return NextResponse.json({ success: true });
        } else {
            return NextResponse.json({ success: false, message: "Invalid credentials" }, { status: 401 });
        }
    } catch (error) {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
