import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt = 'BrandMind — Brand Psychology Platform'
export const size = {
    width: 1200,
    height: 630,
}

export const contentType = 'image/png'

export default async function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    background: 'linear-gradient(135deg, #4c1d95 0%, #1e1b4b 100%)',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'sans-serif',
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '120px',
                        height: '120px',
                        borderRadius: '50%',
                        background: 'rgba(255, 255, 255, 0.1)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        marginBottom: '40px',
                        fontSize: '60px',
                    }}
                >
                    🧠
                </div>
                <div
                    style={{
                        fontSize: 70,
                        fontWeight: 800,
                        letterSpacing: '-0.02em',
                        marginBottom: '20px',
                        background: 'linear-gradient(to bottom right, #ffffff, #a78bfa)',
                        backgroundClip: 'text',
                        color: 'transparent',
                    }}
                >
                    BrandMind
                </div>
                <div
                    style={{
                        fontSize: 32,
                        fontWeight: 500,
                        color: '#ddd6fe',
                        letterSpacing: '-0.01em',
                    }}
                >
                    Brand Psychology Platform
                </div>
            </div>
        ),
        {
            ...size,
        }
    )
}
