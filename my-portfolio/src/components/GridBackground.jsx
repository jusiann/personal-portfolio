function GridBackground() {
    const cell = 48;

    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 pointer-events-none z-0"
            style={{
                backgroundImage: [
                    'radial-gradient(circle, hsl(var(--primary) / 0.7) 1.6px, transparent 2px)',
                    'linear-gradient(hsl(var(--foreground) / 0.06) 1px, transparent 1px)',
                    'linear-gradient(90deg, hsl(var(--foreground) / 0.06) 1px, transparent 1px)',
                ].join(', '),
                backgroundSize: `${cell}px ${cell}px`,
                backgroundPosition: `${cell / 2}px ${cell / 2}px, 0 0, 0 0`,
                maskImage: 'radial-gradient(ellipse 85% 75% at 50% 45%, black 35%, transparent 100%)',
                WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 45%, black 35%, transparent 100%)',
            }}
        />
    );
}

export default GridBackground;
