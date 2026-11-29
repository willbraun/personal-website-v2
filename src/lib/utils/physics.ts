import Matter from 'matter-js';

export interface Point {
	x: number;
	y: number;
}

interface BubblePhysicsOptions {
	container: HTMLElement;
	canvas: HTMLCanvasElement;
	count: number;
	height: number;
	debug?: boolean;
	/** Called with every bubble's position, throttled on mobile. */
	onUpdate: (positions: Point[]) => void;
}

/**
 * Floats `count` circular bodies around a zero-gravity box the size of `container`,
 * pushed around by the mouse and nudged whenever they slow down too much.
 * Returns a cleanup function.
 */
export const createBubblePhysics = ({
	container,
	canvas,
	count,
	height,
	debug = false,
	onUpdate
}: BubblePhysicsOptions): (() => void) => {
	const { Engine, Runner, Bodies, Composite, Events, Body, Render } = Matter;
	const width = container.clientWidth;

	const engine = Engine.create();
	const world = engine.world;
	engine.gravity.y = 0;

	const isMobile = width < 768;
	engine.positionIterations = isMobile ? 6 : 10;
	engine.velocityIterations = isMobile ? 6 : 10;

	// Matches the rendered TechLogoBubble size
	const radius = width < 576 ? 48 : 64;

	const minX = radius + 10;
	const maxX = width - radius - 10;
	const minY = radius + 10;
	const maxY = height - radius - 10;
	const spacing = (maxX - minX) / (count - 1);

	const bodies = Array.from({ length: count }, (_, i) => {
		// Spread bubbles across the width with some jitter, at a random height
		const randomOffset = (Math.random() - 0.5) * Math.min(30, spacing * 0.5);
		const x = Math.max(minX, Math.min(maxX, minX + spacing * i + randomOffset));
		const y = Math.random() * (maxY - minY) + minY;

		return Bodies.circle(x, y, radius, {
			restitution: isMobile ? 0.8 : 0.9,
			density: isMobile ? 0.1 : 0.01,
			friction: 0,
			frictionAir: 0,
			frictionStatic: 0,
			inertia: Infinity
		});
	});

	const wallThickness = 1;
	const wallOptions = { isStatic: true, restitution: 0.8 };
	const walls = [
		Bodies.rectangle(width / 2, height, width, wallThickness, wallOptions),
		Bodies.rectangle(0, height / 2, wallThickness, height, wallOptions),
		Bodies.rectangle(width, height / 2, wallThickness, height, wallOptions),
		Bodies.rectangle(width / 2, 0, width, wallThickness, wallOptions)
	];

	Composite.add(world, [...walls, ...bodies]);

	const offscreen = { x: -100, y: -100 };
	const mouseBody = Bodies.circle(offscreen.x, offscreen.y, 30, {
		isStatic: true,
		restitution: 0.8
	});
	Composite.add(world, mouseBody);

	const handleMouseMove = (event: MouseEvent) => {
		const rect = container.getBoundingClientRect();
		Body.setPosition(mouseBody, { x: event.clientX - rect.left, y: event.clientY - rect.top });
	};
	const handleMouseLeave = () => Body.setPosition(mouseBody, offscreen);

	container.addEventListener('mousemove', handleMouseMove);
	container.addEventListener('mouseleave', handleMouseLeave);

	const render = Render.create({
		canvas,
		engine,
		options: { width, height, wireframes: true, background: 'transparent' }
	});
	if (debug) Render.run(render);

	const runner = Runner.create();
	Runner.run(runner, engine);

	const updateInterval = isMobile ? 2 : 1;
	const minSpeed = isMobile ? 0.2 : 0.5;
	const forceStrength = isMobile ? 0.15 : 0.3;
	let frameCount = 0;

	const keepMoving = (body: Matter.Body) => {
		const speed = Math.hypot(body.velocity.x, body.velocity.y);
		if (speed >= minSpeed) return;

		// Push along the current heading, or in a random direction if nearly stopped
		const angle =
			speed > 0.01 ? Math.atan2(body.velocity.y, body.velocity.x) : Math.random() * Math.PI * 2;
		Body.applyForce(body, body.position, {
			x: Math.cos(angle) * forceStrength,
			y: Math.sin(angle) * forceStrength
		});
	};

	Events.on(runner, 'afterUpdate', () => {
		frameCount++;
		if (frameCount % updateInterval !== 0) return;

		if (frameCount % 10 === 0) bodies.forEach(keepMoving);
		onUpdate(bodies.map((body) => ({ x: body.position.x, y: body.position.y })));
	});

	onUpdate(bodies.map((body) => ({ x: body.position.x, y: body.position.y })));

	return () => {
		container.removeEventListener('mousemove', handleMouseMove);
		container.removeEventListener('mouseleave', handleMouseLeave);
		Runner.stop(runner);
		Render.stop(render);
		Composite.clear(world, false);
		Engine.clear(engine);
	};
};
