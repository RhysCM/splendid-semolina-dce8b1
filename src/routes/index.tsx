import { Link, createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'

export const Route = createFileRoute('/')({
  component: FizzFolkHome,
})

function BotanicalSvg({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.07 }}
      aria-hidden="true"
    >
      <path
        d="M100 20 C100 20, 60 50, 55 100 C50 150, 100 180, 100 180"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M100 60 C100 60, 75 55, 65 70 C55 85, 70 100, 85 95"
        stroke={color}
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M100 90 C100 90, 125 85, 135 100 C145 115, 130 130, 115 125"
        stroke={color}
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M100 120 C100 120, 78 115, 68 130 C58 145, 73 160, 88 155"
        stroke={color}
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="55" cy="100" r="3" fill={color} opacity="0.6" />
      <circle cx="135" cy="100" r="2.5" fill={color} opacity="0.6" />
      <circle cx="68" cy="130" r="2" fill={color} opacity="0.6" />
      <circle cx="100" cy="20" r="4" fill={color} opacity="0.4" />
      <circle cx="100" cy="180" r="4" fill={color} opacity="0.4" />
    </svg>
  )
}

function FlavorCard({ product, index }: { product: (typeof products)[0]; index: number }) {
  const isLarge = index === 0 || index === 3
  return (
    <Link
      to="/products/$productId"
      params={{ productId: product.id.toString() }}
      style={{
        gridColumn: isLarge ? 'span 1' : 'span 1',
        gridRow: index === 0 ? 'span 2' : 'span 1',
        display: 'block',
        textDecoration: 'none',
      }}
    >
      <article
        style={{
          background: product.cardGradient,
          border: `1px solid ${product.accentDim}44`,
          borderRadius: '2px',
          padding: index === 0 ? '3rem 2.5rem' : '2rem 2rem',
          height: '100%',
          position: 'relative',
          overflow: 'hidden',
          cursor: 'pointer',
          transition: 'border-color 0.3s ease, transform 0.3s ease',
          minHeight: index === 0 ? '480px' : '220px',
        }}
        onMouseEnter={(e) => {
          ;(e.currentTarget as HTMLElement).style.borderColor = `${product.accent}88`
          ;(e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'
        }}
        onMouseLeave={(e) => {
          ;(e.currentTarget as HTMLElement).style.borderColor = `${product.accentDim}44`
          ;(e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
        }}
      >
        <BotanicalSvg color={product.accent} />

        <div style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column' }}>
          <div style={{ marginBottom: '1rem' }}>
            <span
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '0.65rem',
                fontWeight: 500,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: product.accent,
                display: 'block',
                marginBottom: '0.5rem',
              }}
            >
              {product.season} · {product.batchNumber}
            </span>
            <h2
              style={{
                fontFamily: "'Cormorant', serif",
                fontSize: index === 0 ? '3.2rem' : '2rem',
                fontWeight: 400,
                lineHeight: 1.05,
                color: '#f0e8d6',
                margin: 0,
                fontStyle: 'italic',
              }}
            >
              {product.name}
            </h2>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '0.7rem',
                fontWeight: 400,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: product.accent,
                marginTop: '0.4rem',
                marginBottom: 0,
              }}
            >
              {product.profile}
            </p>
          </div>

          {index === 0 && (
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontWeight: 300,
                fontSize: '1rem',
                lineHeight: 1.7,
                color: '#c8bfad',
                marginBottom: '2rem',
                maxWidth: '28ch',
              }}
            >
              {product.shortDescription}
            </p>
          )}

          <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <div>
              <span
                style={{
                  fontFamily: "'Cormorant', serif",
                  fontSize: '1.8rem',
                  fontWeight: 300,
                  color: '#f0e8d6',
                }}
              >
                ${product.price}
              </span>
              <span
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: '0.65rem',
                  color: '#9a8c78',
                  marginLeft: '0.4rem',
                }}
              >
                / bottle
              </span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: '0.65rem',
                  fontWeight: 500,
                  letterSpacing: '0.1em',
                  color:
                    product.bottlesRemaining < 100
                      ? '#e06060'
                      : product.accent,
                  display: 'block',
                }}
              >
                {product.bottlesRemaining} left
              </span>
              <span
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: '0.6rem',
                  color: '#9a8c78',
                }}
              >
                of {product.bottlesPerBatch}
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  )
}

function FizzFolkHome() {
  return (
    <div style={{ background: '#0f1621', minHeight: '100vh' }}>
      {/* NAV */}
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: '1.25rem 3rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid #243040',
          background: 'rgba(15,22,33,0.92)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <img src="/fizz-folk-logo.png" alt="Fizz Folk" style={{ height: '32px', width: 'auto' }} />
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
          <a
            href="#flavors"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '0.72rem',
              fontWeight: 500,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#9a8c78',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#c8a040')}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#9a8c78')}
          >
            The Batch
          </a>
          <a
            href="#story"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '0.72rem',
              fontWeight: 500,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#9a8c78',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#c8a040')}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#9a8c78')}
          >
            Our Story
          </a>
          <a
            href="#flavors"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '0.7rem',
              fontWeight: 500,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#c8a040',
              textDecoration: 'none',
              border: '1px solid #6e5820',
              padding: '0.5rem 1.2rem',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              ;(e.target as HTMLElement).style.background = '#c8a04022'
              ;(e.target as HTMLElement).style.borderColor = '#c8a040'
            }}
            onMouseLeave={(e) => {
              ;(e.target as HTMLElement).style.background = 'transparent'
              ;(e.target as HTMLElement).style.borderColor = '#6e5820'
            }}
          >
            Shop Now
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '8rem 2rem 6rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background radial */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 80% 60% at 50% 50%, #1c2a1a22 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '15%',
            left: '8%',
            width: '1px',
            height: '120px',
            background: 'linear-gradient(to bottom, transparent, #c8a04040, transparent)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '20%',
            right: '10%',
            width: '1px',
            height: '80px',
            background: 'linear-gradient(to bottom, transparent, #c8a04030, transparent)',
          }}
        />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <img
            src="/fizz-folk-logo.png"
            alt="Fizz Folk"
            style={{ width: 'min(380px, 80vw)', marginBottom: '2.5rem' }}
          />

          <p
            style={{
              fontFamily: "'Cormorant', serif",
              fontSize: 'clamp(1.4rem, 3vw, 2rem)',
              fontStyle: 'italic',
              fontWeight: 300,
              color: '#9a8c78',
              margin: '0 0 3rem',
              letterSpacing: '0.03em',
            }}
          >
            Soda the way nature intended.
          </p>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              border: '1px solid #6e5820',
              padding: '0.75rem 1.5rem',
              marginBottom: '3.5rem',
              background: '#0f161280',
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: '#c8a040',
                display: 'inline-block',
                animation: 'pulse 2s ease-in-out infinite',
              }}
            />
            <span
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '0.7rem',
                fontWeight: 500,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#c8a040',
              }}
            >
              Spring Drop · Elderflower Lemon · Batch 031 · 214 bottles remaining
            </span>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="#flavors"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '0.72rem',
                fontWeight: 500,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#0f1621',
                background: '#c8a040',
                padding: '0.85rem 2.5rem',
                textDecoration: 'none',
                transition: 'background 0.2s',
                display: 'inline-block',
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.background = '#e8c458')}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.background = '#c8a040')}
            >
              See the Current Batch
            </a>
            <a
              href="#story"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '0.72rem',
                fontWeight: 500,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#c8a040',
                border: '1px solid #6e5820',
                padding: '0.85rem 2.5rem',
                textDecoration: 'none',
                transition: 'all 0.2s',
                display: 'inline-block',
              }}
              onMouseEnter={(e) => {
                ;(e.target as HTMLElement).style.background = '#c8a04015'
                ;(e.target as HTMLElement).style.borderColor = '#c8a040'
              }}
              onMouseLeave={(e) => {
                ;(e.target as HTMLElement).style.background = 'transparent'
                ;(e.target as HTMLElement).style.borderColor = '#6e5820'
              }}
            >
              Our Story
            </a>
          </div>
        </div>

        {/* Scroll hint */}
        <div
          style={{
            position: 'absolute',
            bottom: '2.5rem',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <span
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '0.6rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#6e5820',
            }}
          >
            Scroll
          </span>
          <div
            style={{
              width: '1px',
              height: '40px',
              background: 'linear-gradient(to bottom, #6e5820, transparent)',
            }}
          />
        </div>
      </section>

      {/* FLAVORS SECTION */}
      <section id="flavors" style={{ padding: '6rem 3rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ marginBottom: '3.5rem' }}>
          <span
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '0.65rem',
              fontWeight: 500,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: '#c8a040',
              display: 'block',
              marginBottom: '0.75rem',
            }}
          >
            Current Season
          </span>
          <h2
            style={{
              fontFamily: "'Cormorant', serif",
              fontSize: 'clamp(2.8rem, 5vw, 4.5rem)',
              fontWeight: 400,
              fontStyle: 'italic',
              color: '#f0e8d6',
              margin: '0 0 1rem',
              lineHeight: 1.05,
            }}
          >
            The Current Batch
          </h2>
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 300,
              fontSize: '1rem',
              color: '#9a8c78',
              maxWidth: '48ch',
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            Four flavors. Four harvests. 500 bottles each. When they're gone, we wait for the
            season.
          </p>
        </div>

        {/* Asymmetric editorial grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gridTemplateRows: 'auto auto',
            gap: '1rem',
          }}
        >
          {/* Large card: Elderflower Lemon */}
          <div style={{ gridColumn: '1', gridRow: '1 / 3' }}>
            <FlavorCard product={products[0]} index={0} />
          </div>
          {/* Cucumber Shiso */}
          <div style={{ gridColumn: '2', gridRow: '1' }}>
            <FlavorCard product={products[1]} index={1} />
          </div>
          {/* Smoked Cherry - spans two columns in row 2, occupies col 2 */}
          <div style={{ gridColumn: '2', gridRow: '2' }}>
            <FlavorCard product={products[2]} index={2} />
          </div>
          {/* Ginger Turmeric - tall on right */}
          <div style={{ gridColumn: '3', gridRow: '1 / 3' }}>
            <FlavorCard product={products[3]} index={0} />
          </div>
        </div>
      </section>

      {/* STORY SECTION */}
      <section id="story" style={{ padding: '6rem 3rem', borderTop: '1px solid #243040' }}>
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '6rem',
            alignItems: 'center',
          }}
        >
          <div>
            <span
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '0.65rem',
                fontWeight: 500,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: '#c8a040',
                display: 'block',
                marginBottom: '1.25rem',
              }}
            >
              Where It Comes From
            </span>
            <h2
              style={{
                fontFamily: "'Cormorant', serif",
                fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
                fontWeight: 400,
                fontStyle: 'italic',
                color: '#f0e8d6',
                margin: '0 0 2rem',
                lineHeight: 1.1,
              }}
            >
              We pick the elderflower at dawn. The window is three weeks.
            </h2>
            <div
              style={{
                fontFamily: "'Jost', sans-serif",
                fontWeight: 300,
                fontSize: '0.95rem',
                color: '#9a8c78',
                lineHeight: 1.85,
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
              }}
            >
              <p style={{ margin: 0 }}>
                Miss it and you wait another year. That's not a limitation. That's the entire
                point.
              </p>
              <p style={{ margin: 0 }}>
                Every bottle of Fizz Folk carries the coordinates of where it came from — which
                farm, which season, which batch. We stamp each bottle by hand. Batch 031. 500
                bottles. No more, no less.
              </p>
              <p style={{ margin: 0 }}>
                We use raw cane sugar and wildflower honey. We press whole ingredients the morning
                of production. If you can't picture it growing somewhere, it is not in the bottle.
              </p>
            </div>
            <div
              style={{
                marginTop: '2.5rem',
                paddingTop: '2.5rem',
                borderTop: '1px solid #243040',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: '2rem',
              }}
            >
              {[
                { number: '500', label: 'Bottles per batch' },
                { number: '4', label: 'Seasonal flavors' },
                { number: '100%', label: 'Whole ingredients' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div
                    style={{
                      fontFamily: "'Cormorant', serif",
                      fontSize: '2.5rem',
                      fontWeight: 300,
                      color: '#c8a040',
                      lineHeight: 1,
                      marginBottom: '0.4rem',
                    }}
                  >
                    {stat.number}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: '0.65rem',
                      fontWeight: 400,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: '#6e5820',
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual panel — botanical abstract */}
          <div
            style={{
              position: 'relative',
              aspectRatio: '4/5',
              background: 'linear-gradient(160deg, #1a2a1c 0%, #111820 50%, #1c1420 100%)',
              border: '1px solid #2a3545',
              overflow: 'hidden',
            }}
          >
            <svg
              viewBox="0 0 400 500"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
              aria-hidden="true"
            >
              {/* Central stem */}
              <path
                d="M200 480 C200 480 195 380 200 300 C205 220 195 150 200 60"
                stroke="#c8a040"
                strokeWidth="1"
                strokeLinecap="round"
                opacity="0.3"
              />
              {/* Left branches */}
              <path d="M200 300 C200 300 155 275 130 250 C110 230 120 200 145 210" stroke="#c8a040" strokeWidth="0.8" strokeLinecap="round" opacity="0.25" />
              <path d="M200 240 C200 240 160 220 140 195 C125 175 138 155 158 168" stroke="#c8a040" strokeWidth="0.8" strokeLinecap="round" opacity="0.2" />
              <path d="M200 180 C200 180 165 160 148 135 C135 114 148 95 168 108" stroke="#c8a040" strokeWidth="0.8" strokeLinecap="round" opacity="0.2" />
              {/* Right branches */}
              <path d="M200 280 C200 280 245 255 268 228 C285 208 272 185 250 198" stroke="#c8a040" strokeWidth="0.8" strokeLinecap="round" opacity="0.25" />
              <path d="M200 210 C200 210 242 188 262 160 C277 138 262 118 244 132" stroke="#c8a040" strokeWidth="0.8" strokeLinecap="round" opacity="0.2" />
              <path d="M200 155 C200 155 238 130 256 102 C268 80 254 62 238 76" stroke="#c8a040" strokeWidth="0.8" strokeLinecap="round" opacity="0.2" />
              {/* Leaf shapes */}
              <ellipse cx="125" cy="228" rx="18" ry="10" transform="rotate(-35 125 228)" stroke="#6abf8a" strokeWidth="0.6" opacity="0.2" />
              <ellipse cx="138" cy="160" rx="15" ry="8" transform="rotate(-40 138 160)" stroke="#6abf8a" strokeWidth="0.6" opacity="0.18" />
              <ellipse cx="272" cy="205" rx="18" ry="10" transform="rotate(35 272 205)" stroke="#d4c96a" strokeWidth="0.6" opacity="0.2" />
              <ellipse cx="265" cy="128" rx="14" ry="8" transform="rotate(40 265 128)" stroke="#d4c96a" strokeWidth="0.6" opacity="0.18" />
              {/* Dots / berries */}
              <circle cx="130" cy="250" r="4" fill="#c8a040" opacity="0.3" />
              <circle cx="145" cy="210" r="3" fill="#c8a040" opacity="0.25" />
              <circle cx="268" cy="228" r="4" fill="#c8a040" opacity="0.3" />
              <circle cx="250" cy="198" r="3" fill="#c8a040" opacity="0.25" />
              <circle cx="200" cy="60" r="6" fill="#c8a040" opacity="0.35" />
              {/* Bubble dots */}
              <circle cx="175" cy="390" r="2" fill="#c8a040" opacity="0.2" />
              <circle cx="215" cy="415" r="1.5" fill="#c8a040" opacity="0.15" />
              <circle cx="190" cy="440" r="1" fill="#c8a040" opacity="0.1" />
              <circle cx="225" cy="460" r="2" fill="#c8a040" opacity="0.12" />
            </svg>
            <div
              style={{
                position: 'absolute',
                bottom: '2rem',
                left: '2rem',
                right: '2rem',
              }}
            >
              <div
                style={{
                  fontFamily: "'Cormorant', serif",
                  fontSize: '0.9rem',
                  fontStyle: 'italic',
                  color: '#9a8c78',
                  lineHeight: 1.6,
                }}
              >
                "If you can't picture it growing somewhere, it is not in the bottle."
              </div>
              <div
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: '0.6rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: '#6e5820',
                  marginTop: '0.75rem',
                }}
              >
                — The Fizz Folk Standard
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section
        style={{
          padding: '6rem 3rem',
          background: '#0a0e13',
          borderTop: '1px solid #243040',
          borderBottom: '1px solid #243040',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '0.65rem',
                fontWeight: 500,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: '#c8a040',
                display: 'block',
                marginBottom: '0.75rem',
              }}
            >
              The Method
            </span>
            <h2
              style={{
                fontFamily: "'Cormorant', serif",
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                fontWeight: 400,
                fontStyle: 'italic',
                color: '#f0e8d6',
                margin: 0,
                lineHeight: 1.05,
              }}
            >
              Slow by design. Limited by nature.
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '2px',
            }}
          >
            {[
              {
                number: '01',
                title: 'We forage the season',
                body: "Every flavor starts with a single farm or forager. We visit before the harvest. We know exactly when the elderflower peaks, when the cherry reaches its tartness window, when the ginger root hits the right heat. We don't approximate. We wait.",
              },
              {
                number: '02',
                title: 'Small batch, by hand',
                body: 'Every batch is capped at 500 bottles. Ingredients are pressed whole on production morning. Batch numbers are stamped by hand. The sediment at the bottom of the bottle is not a flaw — it is proof that nothing was filtered out.',
              },
              {
                number: '03',
                title: 'Seasonal drop, then silence',
                body: "When the bottles are gone, we don't restock. We go back to the orchard. We wait for the next harvest. The scarcity is not a marketing tactic. The frost is coming. The cherries simply stopped ripening. We'll be back in the orchards next fall.",
              },
            ].map((step) => (
              <div
                key={step.number}
                style={{
                  padding: '3rem 2.5rem',
                  background: '#18222f',
                  border: '1px solid #243040',
                }}
              >
                <div
                  style={{
                    fontFamily: "'Cormorant', serif",
                    fontSize: '4rem',
                    fontWeight: 300,
                    color: '#243040',
                    lineHeight: 1,
                    marginBottom: '1.5rem',
                  }}
                >
                  {step.number}
                </div>
                <h3
                  style={{
                    fontFamily: "'Cormorant', serif",
                    fontSize: '1.6rem',
                    fontWeight: 500,
                    fontStyle: 'italic',
                    color: '#f0e8d6',
                    margin: '0 0 1rem',
                    lineHeight: 1.2,
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 300,
                    fontSize: '0.9rem',
                    color: '#9a8c78',
                    lineHeight: 1.8,
                    margin: 0,
                  }}
                >
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section
        style={{
          padding: '7rem 3rem',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 60% 80% at 50% 50%, #1a2a1a18 0%, transparent 70%)',
          }}
        />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <p
            style={{
              fontFamily: "'Cormorant', serif",
              fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              fontStyle: 'italic',
              fontWeight: 300,
              color: '#9a8c78',
              margin: '0 0 0.5rem',
            }}
          >
            Smoked Cherry Cardamom.
          </p>
          <p
            style={{
              fontFamily: "'Cormorant', serif",
              fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
              fontStyle: 'italic',
              fontWeight: 300,
              color: '#6e5820',
              margin: '0 0 3rem',
            }}
          >
            19 bottles left. The frost is coming.
          </p>
          <a
            href="#flavors"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '0.72rem',
              fontWeight: 500,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#0f1621',
              background: '#c8a040',
              padding: '1rem 3rem',
              textDecoration: 'none',
              display: 'inline-block',
              transition: 'background 0.2s',
            }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.background = '#e8c458')}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.background = '#c8a040')}
          >
            Get the Last Bottles
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          padding: '3rem',
          borderTop: '1px solid #243040',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '2rem',
        }}
      >
        <div>
          <img
            src="/fizz-folk-logo.png"
            alt="Fizz Folk"
            style={{ height: '28px', width: 'auto', marginBottom: '0.75rem', display: 'block' }}
          />
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 300,
              fontSize: '0.75rem',
              color: '#6e5820',
              margin: 0,
              maxWidth: '32ch',
              lineHeight: 1.6,
            }}
          >
            Small batch. Whole ingredients. Seasonal by necessity, not by choice.
          </p>
        </div>
        <div
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '0.65rem',
            fontWeight: 400,
            letterSpacing: '0.1em',
            color: '#6e5820',
            textAlign: 'right',
          }}
        >
          <div>© {new Date().getFullYear()} Fizz Folk</div>
          <div style={{ marginTop: '0.3rem' }}>500 bottles. When they're gone, we wait.</div>
        </div>
      </footer>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @media (max-width: 768px) {
          nav { padding: 1rem 1.5rem !important; }
          nav > div { gap: 1rem !important; }
          nav > div > a:first-child, nav > div > a:nth-child(2) { display: none; }
          section { padding-left: 1.5rem !important; padding-right: 1.5rem !important; }
          footer { padding: 2rem 1.5rem !important; flex-direction: column; align-items: flex-start; }
          footer > div:last-child { text-align: left !important; }
        }
        @media (max-width: 640px) {
          [style*="gridTemplateColumns: 1fr 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
          [style*="gridTemplateColumns: repeat(3, 1fr)"] {
            grid-template-columns: 1fr !important;
          }
          [style*="gridTemplateColumns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
          [style*="grid-row: 1 / 3"] {
            grid-row: auto !important;
          }
          [style*="gridRow: '1 / 3'"] {
            grid-row: auto !important;
          }
        }
      `}</style>
    </div>
  )
}
