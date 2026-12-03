var e=`---
title: More on Stokes' Theorem and understanding the curl; review of conservative fields
date: 2026-12-02
stewart: 16.8, 16.5
source: OpenStax Calculus Volume 3, §6.7 Stokes' Theorem and §6.3 Conservative Vector Fields
---

:::recap Last time
- [[stokes theorem|Stokes' Theorem]]: $\\oint_C \\mathbf F \\cdot d\\mathbf r = \\iint_S \\operatorname{curl}\\mathbf F \\cdot \\mathbf n\\, dS$, with $C$ traced so that your right thumb along $\\mathbf n$ curls your fingers along $C$.
- $\\operatorname{curl}\\mathbf F \\cdot \\mathbf n$ is the circulation per unit area around the direction $\\mathbf n$.
:::

:::check
Warm-up: for a flat region in the $xy$-plane with $\\mathbf n = \\langle 0, 0, 1 \\rangle$, which way is its edge traced in Stokes' Theorem?
- [x] Counterclockwise, as seen from above
- [ ] Clockwise, as seen from above
  why: With your right thumb pointing up, your fingers curl counterclockwise as seen from above.
???
**Goal.** The direction Stokes' Theorem traces the edge of a flat region in the $xy$-plane whose normal is $\\mathbf n = \\langle 0, 0, 1 \\rangle$. **Plan.** Use the right-hand rule that comes with Stokes' Theorem: point your right thumb along $\\mathbf n$, and your fingers curl the way the edge is traced.

1. **Point the thumb.** $\\mathbf n = \\langle 0, 0, 1 \\rangle$ points straight up, in $+z$. So your right thumb points up.
2. **Read the fingers from above.** Looking down on your hand from above, the fingers of a right hand with the thumb up curl counterclockwise.
3. **With points.** On the unit circle, counterclockwise from above means going $(1, 0, 0) \\to (0, 1, 0) \\to (-1, 0, 0) \\to (0, -1, 0)$.

**Checking with a field.** Take $\\mathbf F = \\langle -y, x, 0 \\rangle$, whose curl is $\\langle 0, 0, 2 \\rangle$. Through the unit disk with $\\mathbf n$ up, the curl dotted with $\\mathbf n$ is $2$, so the flux is $2 \\times \\pi = 2\\pi$. Around the unit circle counterclockwise, $\\mathbf r = \\langle \\cos t, \\sin t, 0 \\rangle$, the integrand $\\mathbf F\\cdot\\mathbf r'$ is $\\sin^2 t + \\cos^2 t = 1$, giving $2\\pi$ ✓. Clockwise would give $-2\\pi$, which doesn't match. This is also why Green's Theorem, which is Stokes' Theorem for flat regions with $\\mathbf n$ up, uses counterclockwise loops.

**Answer:** Counterclockwise, as seen from above.
:::

:::question Today
How does Stokes' Theorem make hard integrals easy, in either direction? What does a zero curl tell you? And how does that connect to conservative fields?
:::

:::idea Swapping to an easier surface
Stokes' Theorem says the flux of $\\operatorname{curl}\\mathbf F$ through $S$ depends only on the edge $C$. So **any two surfaces with the same edge and matching orientation give the same flux of the curl.** When one surface is hard, use an easier one with the same edge, or skip surfaces and compute the loop integral.
>>> A hard surface integral, done through its edge
Find the flux of $\\operatorname{curl}\\mathbf F$ up through the hemisphere $z = \\sqrt{4 - x^2 - y^2}$, for $\\mathbf F = \\langle -y,\\ x,\\ e^{xyz} \\rangle$.

1. **Why not compute it directly.** The curl has terms like $xz\\,e^{xyz}$, and integrating those over a sphere is messy.
2. **The edge.** Where $z = 0$: the circle $x^2 + y^2 = 4$. The upward normal matches counterclockwise from above: $\\langle 2\\cos t, 2\\sin t, 0 \\rangle$, $0 \\le t \\le 2\\pi$.
3. **The field on the edge.** $z = 0$ makes $e^{xyz} = e^0 = 1$, so $\\mathbf F = \\langle -2\\sin t, 2\\cos t, 1 \\rangle$.
4. **The direction of motion.** $\\mathbf r' = \\langle -2\\sin t, 2\\cos t, 0 \\rangle$. Its $z$ part is $0$, so the messy third component doesn't matter.
5. **Dot product and integral.** $4\\sin^2 t + 4\\cos^2 t + 0 = 4$, and $\\int_0^{2\\pi} 4\\, dt = 8\\pi$.

**The same answer through the flat disk.** On $z = 0$, the curl's $z$ part is $Q_x - P_y = 1 + 1 = 2$ (the $e^{xyz}$ term doesn't enter it). Flux up through the disk of radius $2$: $2 \\times 4\\pi = 8\\pi$ ✓.
<<<
:::

:::figure 3d-same-edge
The hemisphere $z = \\sqrt{4 - x^2 - y^2}$ (pink) and the flat disk $x^2 + y^2 \\le 4$ (blue) have the same edge $C$, the circle of radius $2$ at $z = 0$. Both normals point up, which matches $C$ traced counterclockwise from above (the arrow at $(0, -2, 0)$ points in $+x$, the counterclockwise way there). So the curl of $\\mathbf F = \\langle -y, x, e^{xyz} \\rangle$ has the same flux through both, $8\\pi$, and the flat disk is the easy one.
:::

:::check
$S_1$ is the upper half of the unit sphere and $S_2$ is the paraboloid $z = 1 - x^2 - y^2$, $z \\ge 0$, both with upward normals. If the flux of $\\operatorname{curl}\\mathbf F$ through $S_1$ is $7$, what is it through $S_2$?
answer: 7
???
**Goal.** The flux of $\\operatorname{curl}\\mathbf F$ through the paraboloid $S_2$, knowing it's $7$ through the half sphere $S_1$. **Plan.** Stokes' Theorem says the flux of the curl through a surface equals the loop integral around its edge. So if the two surfaces have the same edge, traced the same way, they have the same flux. Check that.

1. **The edge of $S_1$.** The upper half of the unit sphere is $z = \\sqrt{1 - x^2 - y^2}$ with $z \\ge 0$. It ends where $z = 0$, which is $x^2 + y^2 = 1$: the unit circle in the $xy$-plane.
2. **The edge of $S_2$.** The paraboloid $z = 1 - x^2 - y^2$ with $z \\ge 0$ also ends where $z = 0$: $1 - x^2 - y^2 = 0$, so $x^2 + y^2 = 1$. The same unit circle.
3. **The direction.** Both have upward normals. By the right-hand rule (thumb up), both edges are traced counterclockwise seen from above. Same circle, same direction.
4. **Stokes' Theorem.** Flux through $S_1$ $=$ $\\oint_C \\mathbf F\\cdot d\\mathbf r$ $=$ flux through $S_2$. The first is $7$, so the second is $7$.

**Checking with a field.** For $\\mathbf F = \\langle -y, x, 0 \\rangle$, the loop integral counterclockwise around the unit circle is $2\\pi$. Working out the flux of its curl $\\langle 0, 0, 2 \\rangle$ through the half sphere and through the paraboloid separately gives $2\\pi$ for both ✓, even though the surfaces have different shapes.

**Answer:** $7$.
:::

:::idea Using Stokes' Theorem for a line integral
Going the other way: a loop integral around a closed curve made of several pieces can be replaced by the flux of the curl through any surface the curve bounds. A flat surface is usually easiest.
>>> A triangle in space, both ways
Let $C$ be the triangle $(1, 0, 0) \\to (0, 1, 0) \\to (0, 0, 1) \\to (1, 0, 0)$, and $\\mathbf F = \\langle z, x, y \\rangle$.

**With Stokes' Theorem.**
1. **The curl.** $\\langle R_y - Q_z, P_z - R_x, Q_x - P_y \\rangle = \\langle 1, 1, 1 \\rangle$.
2. **The surface.** The flat triangle, in the plane $x + y + z = 1$. Its normal is along $\\langle 1, 1, 1 \\rangle$. Seen from above, the corners go $(1, 0) \\to (0, 1) \\to (0, 0)$: counterclockwise, so the matching normal points up, $\\mathbf n = \\tfrac{1}{\\sqrt3}\\langle 1, 1, 1 \\rangle$.
3. **Curl dotted with the normal.** $\\tfrac{1 + 1 + 1}{\\sqrt3} = \\sqrt3$, the same at every point.
4. **The triangle's area.** Two sides from $(1, 0, 0)$ are $\\langle -1, 1, 0 \\rangle$ and $\\langle -1, 0, 1 \\rangle$, with cross product $\\langle 1, 1, 1 \\rangle$ of length $\\sqrt3$. Half of that: $\\tfrac{\\sqrt3}{2}$ (Aug 31).
5. **Flux.** $\\sqrt3 \\times \\tfrac{\\sqrt3}{2} = \\tfrac32$.

**Directly, side by side.** On $(1, 0, 0) \\to (0, 1, 0)$: $\\mathbf r = \\langle 1 - t, t, 0 \\rangle$, $\\mathbf F = \\langle 0, 1 - t, t \\rangle$, $\\mathbf r' = \\langle -1, 1, 0 \\rangle$, so the integrand is $1 - t$, giving $\\tfrac12$. The other two sides work the same way and give $\\tfrac12$ each. Total $\\tfrac32$ ✓.
<<<
:::

:::figure 3d-triangle-stokes
The triangle with corners $(1, 0, 0)$, $(0, 1, 0)$, $(0, 0, 1)$, in the plane $x + y + z = 1$. The arrows on the edges show the order $(1, 0, 0) \\to (0, 1, 0) \\to (0, 0, 1) \\to (1, 0, 0)$. The arrow in the middle is the matching normal $\\mathbf n = \\tfrac{1}{\\sqrt3}\\langle 1, 1, 1 \\rangle$, pointing up and out from the origin. With $\\operatorname{curl}\\mathbf F = \\langle 1, 1, 1 \\rangle$, $\\operatorname{curl}\\mathbf F\\cdot\\mathbf n = \\sqrt3$ everywhere, and the area is $\\tfrac{\\sqrt3}{2}$, so the loop integral is $\\tfrac32$.
:::

:::check
For $\\mathbf F = \\langle -y,\\ x,\\ 0 \\rangle$, find $\\oint_C \\mathbf F \\cdot d\\mathbf r$ around the square $0 \\le x \\le 3$, $0 \\le y \\le 3$ in the plane $z = 5$, counterclockwise as seen from above.
answer: 18
???
**Goal.** $\\oint_C \\mathbf F\\cdot d\\mathbf r$ for $\\mathbf F = \\langle -y, x, 0 \\rangle$ around the square $0 \\le x \\le 3$, $0 \\le y \\le 3$ at height $z = 5$, counterclockwise from above. **Plan.** The square has four sides, which means four line integrals. Stokes' Theorem replaces all of them with one flux of the curl through the flat square inside.

1. **The curl.** $P = -y$, $Q = x$, $R = 0$. $R_y - Q_z = 0 - 0 = 0$, $P_z - R_x = 0 - 0 = 0$, $Q_x - P_y = 1 - (-1) = 2$. So $\\operatorname{curl}\\mathbf F = \\langle 0, 0, 2 \\rangle$.
2. **The surface and its normal.** Use the flat square itself, at height $5$. Counterclockwise from above matches the normal pointing up: $\\mathbf n = \\langle 0, 0, 1 \\rangle$.
3. **Curl dotted with the normal.** $\\langle 0, 0, 2 \\rangle\\cdot\\langle 0, 0, 1 \\rangle = 2$, the same at every point.
4. **Flux.** $2$ times the area $3 \\times 3 = 9$: $18$. The height $z = 5$ never entered, because nothing in $\\mathbf F$ or its curl depends on $z$.

**Checking side by side.** Along the bottom side ($y = 0$, moving in $+x$), $\\mathbf F = \\langle 0, x, 0 \\rangle$ points across the motion, so it gives $0$. Along the right side ($x = 3$, moving in $+y$ for a length $3$), $\\mathbf F = \\langle -y, 3, 0 \\rangle$, and the part along the motion is $3$, so it gives $3 \\times 3 = 9$. Along the top ($y = 3$, moving in $-x$), $\\mathbf F = \\langle -3, x, 0 \\rangle$, and the part along the motion is $3$, giving $9$. Along the left side ($x = 0$, moving in $-y$), $\\mathbf F = \\langle -y, 0, 0 \\rangle$ points across the motion, giving $0$. Total $0 + 9 + 9 + 0 = 18$ ✓.

**Answer:** $18$.
:::

:::idea What a zero curl tells you
If $\\operatorname{curl}\\mathbf F = \\mathbf 0$ everywhere on a surface $S$, then Stokes' Theorem gives $\\oint_C \\mathbf F \\cdot d\\mathbf r = 0$ around its edge. So:

**In a region with no holes, zero curl means every closed loop gives $0$**, because every loop is the edge of some surface inside the region. And zero around every loop means path independence, which means conservative (Oct 14's four equivalent statements, now in 3D).

**A nonzero curl somewhere** means some small loop there has nonzero circulation, so the field isn't conservative.
>>> Both directions, with numbers
**Zero curl: $\\mathbf F = \\langle yz, xz, xy \\rangle$.** Its curl is $\\langle x - x, y - y, z - z \\rangle = \\mathbf 0$ (Nov 13). It's $\\nabla(xyz)$. Around the triangle from the last part: on $(1, 0, 0) \\to (0, 1, 0)$, $z = 0$, so $\\mathbf F = \\langle 0, 0, (1 - t)t \\rangle$, and $\\mathbf r' = \\langle -1, 1, 0 \\rangle$ has no $z$ part: $0$. The other two sides also give $0$ by the same pattern, so the loop gives $0$, as zero curl predicts.

**Nonzero curl: $\\mathbf F = \\langle z, x, y \\rangle$.** Its curl is $\\langle 1, 1, 1 \\rangle$, and the same triangle gave $\\tfrac32 \\ne 0$. So it isn't conservative.
<<<
:::

:::check
$\\operatorname{curl}\\mathbf F = \\mathbf 0$ everywhere in space. What is $\\oint_C \\mathbf F \\cdot d\\mathbf r$ around any closed curve $C$?
answer: 0
???
**Goal.** $\\oint_C \\mathbf F\\cdot d\\mathbf r$ around any closed curve, when $\\operatorname{curl}\\mathbf F = \\mathbf 0$ everywhere in space. **Plan.** Stokes' Theorem turns the loop integral into the flux of the curl through a surface whose edge is $C$, so first make sure such a surface exists, then use that the curl is $\\mathbf 0$.

1. **A surface with edge $C$.** Space has no holes, so any closed curve can be shrunk to a point without leaving space. As it shrinks, the in-between curves sweep out a surface whose edge is $C$.
2. **Stokes' Theorem.** $\\oint_C \\mathbf F\\cdot d\\mathbf r = \\iint_S \\operatorname{curl}\\mathbf F\\cdot\\mathbf n\\, dS$.
3. **Put in the zero curl.** $\\operatorname{curl}\\mathbf F\\cdot\\mathbf n = \\mathbf 0\\cdot\\mathbf n = 0$ at every point, so the flux is $0$.

**An example.** $\\mathbf F = \\langle 2x,\\ 3z,\\ 3y \\rangle$ has zero curl everywhere. Around the unit circle $\\mathbf r = \\langle \\cos t, \\sin t, 0 \\rangle$: $\\mathbf F = \\langle 2\\cos t, 0, 3\\sin t \\rangle$ and $\\mathbf r' = \\langle -\\sin t, \\cos t, 0 \\rangle$, so $\\mathbf F\\cdot\\mathbf r' = -2\\sin t\\cos t$. Over $0 \\le t \\le 2\\pi$ this is positive as often as negative, and the integral is $0$ ✓.

**Answer:** $0$.
:::

:::idea Review: conservative fields in 3D
For $\\mathbf F$ with continuous partial derivatives on a region $D$ in space with no holes, these all say the same thing:
1. $\\mathbf F = \\nabla f$ for some potential function $f$.
2. $\\int_C \\mathbf F \\cdot d\\mathbf r$ is path independent, and equals $f(\\text{end}) - f(\\text{start})$.
3. $\\oint_C \\mathbf F \\cdot d\\mathbf r = 0$ around every closed curve.
4. $\\operatorname{curl}\\mathbf F = \\mathbf 0$.

1 gives 4 because the curl of a gradient is $\\mathbf 0$ (Nov 13). 4 gives 3 by Stokes' Theorem (the last part). 3 and 2 are the same (Oct 14). 2 gives 1 by building $f$ as the integral from a fixed point (Oct 12).
>>> Using the four statements on one field
Take $\\mathbf F = \\langle 2x,\\ 3z,\\ 3y \\rangle$.
1. **Statement 4.** $\\operatorname{curl}\\mathbf F = \\langle 3 - 3, 0 - 0, 0 - 0 \\rangle = \\mathbf 0$, and $\\mathbf F$ is defined everywhere.
2. **Statement 1.** Integrate $P = 2x$ in $x$: $f = x^2 + g(y, z)$. Match $Q$: $g_y = 3z$, so $g = 3yz + h(z)$. Match $R$: $3y + h'(z) = 3y$, so $h = 0$. So $f = x^2 + 3yz$.
3. **Statement 2.** From $(0, 0, 0)$ to $(1, 2, 3)$, any path gives $f(1, 2, 3) - f(0, 0, 0) = 1 + 18 = 19$.
4. **Check with a straight path.** $\\mathbf r = \\langle t, 2t, 3t \\rangle$: $\\mathbf F = \\langle 2t, 9t, 6t \\rangle$ and $\\mathbf r' = \\langle 1, 2, 3 \\rangle$, so the integrand is $2t + 18t + 18t = 38t$, and $\\int_0^1 38t\\, dt = 19$ ✓.
<<<
:::

:::check
Find $\\int_C \\langle 2x,\\ 3z,\\ 3y \\rangle \\cdot d\\mathbf r$ along any path from $(1, 0, 0)$ to $(2, 1, 1)$.
answer: 6
???
**Goal.** $\\int_C \\langle 2x,\\ 3z,\\ 3y \\rangle\\cdot d\\mathbf r$ from $(1, 0, 0)$ to $(2, 1, 1)$ along any path. **Plan.** "Any path" means the answer doesn't depend on the path, which is what a conservative field gives. Check that the curl is $\\mathbf 0$, find a potential $f$, then compute $f(\\text{end}) - f(\\text{start})$.

1. **Curl.** $P = 2x$, $Q = 3z$, $R = 3y$. $R_y - Q_z = 3 - 3 = 0$. $P_z - R_x = 0 - 0 = 0$. $Q_x - P_y = 0 - 0 = 0$. The curl is $\\mathbf 0$ on all of space, which has no holes, so the field is conservative.
2. **Integrate $P$ in $x$.** $f_x$ must be $2x$, so $f = x^2 + g(y, z)$, where $g$ is whatever doesn't depend on $x$.
3. **Match $Q$.** $f_y = g_y$ must be $3z$. Treating $z$ as a fixed number, $g = 3yz + h(z)$.
4. **Match $R$.** $f_z = 3y + h'(z)$ must be $3y$, so $h'(z) = 0$. Take $f = x^2 + 3yz$.
5. **End minus start.** $f(2, 1, 1) = 4 + 3 = 7$ and $f(1, 0, 0) = 1 + 0 = 1$, so the integral is $7 - 1 = 6$.

**Checking on one path.** The straight segment $\\mathbf r = \\langle 1 + t,\\ t,\\ t \\rangle$, $0 \\le t \\le 1$: $\\mathbf r' = \\langle 1, 1, 1 \\rangle$ and $\\mathbf F = \\langle 2 + 2t,\\ 3t,\\ 3t \\rangle$, so $\\mathbf F\\cdot\\mathbf r' = 2 + 8t$, and $\\int_0^1 (2 + 8t)\\, dt = 2 + 4 = 6$ ✓.

**Answer:** $6$.
:::

:::summary Summary
- Same edge, same orientation: same flux of the curl. Swap a hard surface for an easy one, or compute the edge's loop integral.
- A loop integral around a closed curve can be replaced by the flux of the curl through a flat surface it bounds.
- Zero curl on a region with no holes means every loop gives $0$: conservative. The four statements (gradient, path independent, zero around loops, zero curl) are equivalent there.

**Common mistakes:**
- Choosing an easier surface with a different edge, or the opposite orientation.
- Concluding conservative from zero curl on a region with a hole (Dec 4).
:::
`;export{e as default};