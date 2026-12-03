var e=`---
title: Surfaces in R3
date: 2026-11-04
stewart: 16.6
source: OpenStax Calculus Volume 3, §6.6 Surface Integrals (parametric surfaces)
---

:::recap Last time
- On Oct 2, a curve in space was a [[vector function]] $\\mathbf r(t)$ with one parameter, and $\\mathbf r'(t)$ was tangent to it.
- On Oct 28 and Nov 2, cylindrical and spherical coordinates turned cylinders and spheres into "coordinate $=$ number".
:::

:::check
Warm-up: where is the curve $\\mathbf r(t) = \\langle \\cos t, \\sin t, t \\rangle$ at $t = \\tfrac\\pi2$?
- [x] $\\big(0, 1, \\tfrac\\pi2\\big)$
- [ ] $\\big(1, 0, \\tfrac\\pi2\\big)$
  why: $\\cos\\tfrac\\pi2 = 0$ and $\\sin\\tfrac\\pi2 = 1$, so the first two coordinates are $0$ and $1$, in that order.
- [ ] $(0, 1, 1)$
  why: The third coordinate is $t$ itself, which is $\\tfrac\\pi2$, not $1$.
- [ ] $\\big(\\tfrac\\pi2, 0, 1\\big)$
  why: Plug $t$ into each component in order: $\\cos t$, then $\\sin t$, then $t$.
???
**Goal.** The point $\\mathbf r(t) = \\langle \\cos t, \\sin t, t \\rangle$ reaches at $t = \\tfrac\\pi2$. **Plan.** Put $t = \\tfrac\\pi2$ into each component, in order.

1. **First component.** $\\cos\\tfrac\\pi2 = 0$: a quarter turn around the unit circle starting from $(1, 0)$ lands at $(0, 1)$, whose first coordinate is $0$.
2. **Second component.** $\\sin\\tfrac\\pi2 = 1$, the second coordinate of $(0, 1)$.
3. **Third component.** It's $t$ itself: $\\tfrac\\pi2 \\approx 1.571$.
4. **The point.** $\\big(0, 1, \\tfrac\\pi2\\big)$.

**What it means.** The first two components go around the unit circle while the height $z = t$ keeps rising: a helix. At $t = 0$ it's at $(1, 0, 0)$, and a quarter turn later it's a quarter of the way around and $\\tfrac\\pi2$ higher.

**Answer:** $\\big(0, 1, \\tfrac\\pi2\\big)$.
:::

:::question Today
A curve needs one parameter. How do you describe a surface, like a sphere, a cylinder, or the graph of $z = f(x, y)$, with a formula? And how do you find a vector perpendicular to it, for its tangent plane?
:::

:::idea Parametric surfaces
A [[parametric surface]] uses **two** parameters:
$$\\mathbf r(u, v) = \\langle x(u, v),\\ y(u, v),\\ z(u, v) \\rangle, \\qquad (u, v) \\text{ in a region } D.$$
Each point $(u, v)$ of $D$ gives one point in space, and together they make the surface.

**Grid curves.** Holding $v$ fixed and letting $u$ vary traces a curve on the surface; so does holding $u$ fixed. These curves make a grid on the surface, like lines of latitude and longitude on a globe.

**The surfaces to know:**
- **A graph** $z = f(x, y)$: $\\mathbf r(x, y) = \\langle x,\\ y,\\ f(x, y) \\rangle$, with $x$ and $y$ as the parameters.
- **A cylinder** $x^2 + y^2 = a^2$: $\\mathbf r(\\theta, z) = \\langle a\\cos\\theta,\\ a\\sin\\theta,\\ z \\rangle$.
- **A sphere** $x^2 + y^2 + z^2 = a^2$: $\\mathbf r(\\varphi, \\theta) = \\langle a\\sin\\varphi\\cos\\theta,\\ a\\sin\\varphi\\sin\\theta,\\ a\\cos\\varphi \\rangle$, with $0 \\le \\varphi \\le \\pi$, $0 \\le \\theta \\le 2\\pi$.
- **A cone** $z = \\sqrt{x^2 + y^2}$: $\\mathbf r(r, \\theta) = \\langle r\\cos\\theta,\\ r\\sin\\theta,\\ r \\rangle$.
- **A plane** through the point $P$ containing the directions $\\mathbf a$ and $\\mathbf b$: $\\mathbf r(u, v) = P + u\\,\\mathbf a + v\\,\\mathbf b$.
>>> Where these come from, and how to check one
**What a parametrization is.** A rule $\\mathbf r(u, v)$ that turns each pair of numbers $(u, v)$ into a point in space. All those points together make the surface. For example, for the cylinder $\\mathbf r(\\theta, z) = \\langle 2\\cos\\theta, 2\\sin\\theta, z \\rangle$, the pair $(\\theta, z) = (0, 5)$ gives the point $(2, 0, 5)$.

**How to come up with one.** Use coordinates in which the surface is "one coordinate $=$ a number" (or "one coordinate $=$ a formula in the others"). Fix that one, and let the other two be the parameters.
- **Cylinder** $x^2 + y^2 = a^2$: every point is at distance $a$ from the $z$-axis, so in cylindrical coordinates it's $r = a$. The free ones are $\\theta$ and $z$: $x = a\\cos\\theta$, $y = a\\sin\\theta$, $z = z$.
- **Sphere** $x^2 + y^2 + z^2 = a^2$: every point is at distance $a$ from the origin, so in spherical coordinates it's $\\rho = a$. The free ones are $\\varphi$ and $\\theta$.
- **Graph** $z = f(x, y)$: $z$ is a formula in $x$ and $y$, so $x$ and $y$ are free.
- **Cone** $z = \\sqrt{x^2 + y^2}$: height equals distance from the axis, $z = r$. The free ones are $r$ and $\\theta$.

**Checking one.** Put the parametrization into the surface's equation; it should hold for every $(u, v)$.
- Cylinder: $x^2 + y^2 = a^2\\cos^2\\theta + a^2\\sin^2\\theta = a^2$ ✓ (using $\\cos^2 + \\sin^2 = 1$).
- Sphere: $x^2 + y^2 = a^2\\sin^2\\varphi$, and adding $z^2 = a^2\\cos^2\\varphi$ gives $a^2$ ✓.
- Cone: $\\sqrt{x^2 + y^2} = \\sqrt{r^2} = r = z$ ✓ (with $r \\ge 0$).

**The ranges matter.** $0 \\le \\theta \\le 2\\pi$ goes around once. On the sphere, $0 \\le \\varphi \\le \\pi$ goes from the north pole to the south pole once. A smaller range gives part of the surface: $0 \\le \\varphi \\le \\tfrac\\pi2$ is only the upper half.
<<<
:::

:::figure 3d-parametric-gallery
The surfaces from the list, each drawn with its grid curves: one set of lines for each parameter held fixed. Tap through **Cylinder** (radius $2$, $0 \\le z \\le 3$), **Sphere** (radius $2$), **Cone**, **Plane**, and **Graph**. On the cylinder, holding $\\theta$ fixed gives the vertical lines and holding $z$ fixed gives the circles. On the sphere, holding $\\varphi$ fixed gives the circles of latitude and holding $\\theta$ fixed gives the curves from pole to pole.
:::

:::check
Which parametrizes the cylinder $x^2 + z^2 = 9$, whose axis is the $y$-axis?
- [x] $\\langle 3\\cos u,\\ v,\\ 3\\sin u \\rangle$
- [ ] $\\langle 3\\cos u,\\ 3\\sin u,\\ v \\rangle$
  why: That gives $x^2 + y^2 = 9$, a cylinder around the $z$-axis. Here the circle is in $x$ and $z$, and $y$ is the free one.
- [ ] $\\langle 9\\cos u,\\ v,\\ 9\\sin u \\rangle$
  why: The radius is $\\sqrt9 = 3$. With $9$, $x^2 + z^2 = 81$.
- [ ] $\\langle \\cos u,\\ v,\\ \\sin u \\rangle$
  why: That's a cylinder of radius $1$: $x^2 + z^2 = 1$.
???
**Goal.** A parametrization of the cylinder $x^2 + z^2 = 9$, whose axis is the $y$-axis. **Plan.** The equation only involves $x$ and $z$, so those two go around a circle, and $y$ is free. Write the circle with $\\cos u$ and $\\sin u$, use $v$ for $y$, then check the equation.

1. **The circle.** $x^2 + z^2 = 9$ is a circle of radius $\\sqrt9 = 3$ in $x$ and $z$, so $x = 3\\cos u$ and $z = 3\\sin u$.
2. **The free direction.** $y$ doesn't appear in the equation, so it can be anything: $y = v$.
3. **In order.** $\\mathbf r(u, v) = \\langle 3\\cos u,\\ v,\\ 3\\sin u \\rangle$.
4. **Check.** $x^2 + z^2 = 9\\cos^2 u + 9\\sin^2 u = 9$ ✓. For example, $u = 0$, $v = 5$ gives $(3, 5, 0)$, and $9 + 0 = 9$ ✓.

**Answer:** $\\langle 3\\cos u,\\ v,\\ 3\\sin u \\rangle$.
:::

:::idea From a parametrization back to an equation
Given $\\mathbf r(u, v)$, you can find what surface it is by **eliminating the parameters**: combine $x$, $y$, and $z$ until $u$ and $v$ cancel out.

**Example.** $\\mathbf r(u, v) = \\langle u\\cos v,\\ u\\sin v,\\ u^2 \\rangle$, with $u \\ge 0$.
1. $x^2 + y^2 = u^2\\cos^2 v + u^2\\sin^2 v = u^2$.
2. $z = u^2$ too.
3. So $z = x^2 + y^2$: a paraboloid opening upward.
>>> Each step, and how to spot the combination
**The goal.** Find one equation in $x$, $y$, $z$ that every point $\\mathbf r(u, v)$ satisfies, by combining them so $u$ and $v$ cancel.

**Step 1: why $x^2 + y^2$.** When $\\cos$ and $\\sin$ of the same parameter appear, squaring and adding makes $\\cos^2 + \\sin^2 = 1$, and that parameter disappears. Here $x = u\\cos v$ and $y = u\\sin v$, so $x^2 + y^2 = u^2(\\cos^2 v + \\sin^2 v) = u^2$. Now $v$ is gone.

**Step 2.** $z = u^2$ already has only $u$.

**Step 3: remove $u$.** $x^2 + y^2$ and $z$ both equal $u^2$, so they equal each other: $z = x^2 + y^2$. Check with $(u, v) = (2, 0)$: the point is $(2, 0, 4)$, and $2^2 + 0^2 = 4$ ✓.

**What the grid curves are.** Fixing $u = 1$ and letting $v$ change gives $\\langle \\cos v, \\sin v, 1 \\rangle$: a circle of radius $1$ at height $1$. Fixing $v = 0$ gives $\\langle u, 0, u^2 \\rangle$: the parabola $z = x^2$ in the $xz$-plane. So the surface is circles stacked up, getting wider as they go higher: a paraboloid opening upward.

**For planes:** if every component is a number plus multiples of $u$ and $v$ (no squares, no $\\sin$ or $\\cos$), solve two of them for $u$ and $v$ and put those into the third.
<<<
:::

:::figure 3d-paraboloid-uv
$\\mathbf r(u, v) = \\langle u\\cos v, u\\sin v, u^2 \\rangle$ for $0 \\le u \\le 1.5$. Holding $u$ fixed gives a circle of radius $u$ at height $u^2$; holding $v$ fixed gives a parabola going up from the origin. Every point satisfies $z = x^2 + y^2$. For example, $u = 1$, $v = \\tfrac\\pi3$ is the point $\\big(\\tfrac12, \\tfrac{\\sqrt3}{2}, 1\\big)$, and $\\tfrac14 + \\tfrac34 = 1$ ✓.
:::

:::check
What surface is $\\mathbf r(u, v) = \\langle u,\\ v,\\ 6 - 2u - 3v \\rangle$?
- [x] the plane $2x + 3y + z = 6$
- [ ] the plane $x + y + z = 6$
  why: $x = u$ and $y = v$, so $z = 6 - 2x - 3y$, which rearranges to $2x + 3y + z = 6$.
- [ ] a paraboloid
  why: Every component is a number plus multiples of $u$ and $v$, with no squares. That always gives a plane.
- [ ] a line
  why: Two free parameters make a surface. A line has only one.
???
**Goal.** The surface $\\mathbf r(u, v) = \\langle u,\\ v,\\ 6 - 2u - 3v \\rangle$. **Plan.** Since $x = u$ and $y = v$, replace $u$ and $v$ by $x$ and $y$ in the third component to get an equation for $z$, then rearrange.

1. **Read off $x$ and $y$.** $x = u$ and $y = v$.
2. **Write $z$ with them.** $z = 6 - 2u - 3v = 6 - 2x - 3y$.
3. **Rearrange.** Add $2x + 3y$ to both sides: $2x + 3y + z = 6$. That's a plane, since $x$, $y$, $z$ each appear only to the first power.

**Checking two points.** $u = 0$, $v = 0$ gives $(0, 0, 6)$: $0 + 0 + 6 = 6$ ✓. $u = 3$, $v = 0$ gives $(3, 0, 0)$: $6 + 0 + 0 = 6$ ✓.

**Answer:** The plane $2x + 3y + z = 6$.
:::

:::idea Tangent vectors and the normal vector
At a point $\\mathbf r(u_0, v_0)$ of the surface:
- $\\mathbf r_u = \\langle x_u, y_u, z_u \\rangle$ is tangent to the grid curve where $v = v_0$ (only $u$ changes).
- $\\mathbf r_v = \\langle x_v, y_v, z_v \\rangle$ is tangent to the grid curve where $u = u_0$.
- $\\mathbf n = \\mathbf r_u \\times \\mathbf r_v$ is perpendicular to both, so it's **normal** to the surface.

The **tangent plane** is the plane through $\\mathbf r(u_0, v_0)$ with normal vector $\\mathbf n$. The surface is **smooth** where $\\mathbf r_u \\times \\mathbf r_v \\ne \\mathbf 0$.
>>> Why $\\mathbf r_u$ is tangent and the cross product is normal
**$\\mathbf r_u$ points along the surface.** Fix $v$ at one number, say $v = 1$, and let only $u$ change. The points $\\mathbf r(u, 1)$ trace a curve that lies on the surface. On Oct 2, the derivative of a curve is the direction it's moving, which is along (tangent to) the curve. This curve's derivative with respect to $u$ is exactly $\\mathbf r_u$. So $\\mathbf r_u$ points along the surface. The same goes for $\\mathbf r_v$, with $u$ fixed instead.

**The cross product points straight out.** The cross product of two arrows is perpendicular to both of them (Aug 31). $\\mathbf r_u$ and $\\mathbf r_v$ are two different directions along the surface, so their cross product is perpendicular to the surface: it sticks straight out of it. That's what "normal" means.

**When it fails.** If $\\mathbf r_u \\times \\mathbf r_v = \\mathbf 0$, the two arrows point the same way (or one is $\\mathbf 0$), and there's no single direction sticking straight out. For example, at the tip of a cone the surface comes to a point, and no flat plane fits there.
<<<

**Example.** Find the tangent plane to $\\mathbf r(u, v) = \\langle u + v,\\ 3u^2,\\ u - v \\rangle$ at the point $(2, 3, 0)$.
1. **Which $(u, v)$?** $u + v = 2$ and $u - v = 0$ give $u = v = 1$, and then $3u^2 = 3$ ✓.
2. **Tangent vectors:** $\\mathbf r_u = \\langle 1,\\ 6u,\\ 1 \\rangle = \\langle 1, 6, 1 \\rangle$ and $\\mathbf r_v = \\langle 1, 0, -1 \\rangle$.
3. **Normal:** $\\mathbf r_u \\times \\mathbf r_v = \\langle -6,\\ 2,\\ -6 \\rangle$.
4. **Plane:** $-6(x - 2) + 2(y - 3) - 6(z - 0) = 0$, which simplifies to $3x - y + 3z = 3$.
>>> Each step of the example, worked out
**Step 1: which $(u, v)$ gives the point.** The point $(2, 3, 0)$ has to equal $\\mathbf r(u, v) = \\langle u + v, 3u^2, u - v \\rangle$ for some $u$ and $v$. Match each coordinate: $u + v = 2$ and $u - v = 0$. Adding them: $2u = 2$, so $u = 1$, and then $v = 1$. Check the middle coordinate: $3u^2 = 3$, matching $y = 3$ ✓.

**Step 2: two arrows along the surface.** Differentiate each coordinate. For $\\mathbf r_u$, treat $v$ as a fixed number: $\\tfrac{\\partial}{\\partial u}(u + v) = 1$, $\\tfrac{\\partial}{\\partial u}(3u^2) = 6u$, $\\tfrac{\\partial}{\\partial u}(u - v) = 1$. At $u = 1$: $\\langle 1, 6, 1 \\rangle$. For $\\mathbf r_v$, treat $u$ as fixed: $1$, $0$, $-1$.

**Step 3: the cross product, one component at a time.** The rule is $\\langle a_1, a_2, a_3 \\rangle \\times \\langle b_1, b_2, b_3 \\rangle = \\langle a_2b_3 - a_3b_2,\\ a_3b_1 - a_1b_3,\\ a_1b_2 - a_2b_1 \\rangle$. With $\\langle 1, 6, 1 \\rangle$ and $\\langle 1, 0, -1 \\rangle$:
- first: $6 \\cdot (-1) - 1 \\cdot 0 = -6$,
- second: $1 \\cdot 1 - 1 \\cdot (-1) = 2$,
- third: $1 \\cdot 0 - 6 \\cdot 1 = -6$.

Check it's perpendicular to both (dot product $0$): $\\langle -6, 2, -6 \\rangle \\cdot \\langle 1, 6, 1 \\rangle = -6 + 12 - 6 = 0$ ✓ and $\\cdot\\, \\langle 1, 0, -1 \\rangle = -6 + 0 + 6 = 0$ ✓.

**Step 4: the plane.** A point $(x, y, z)$ is on the plane when the arrow from $(2, 3, 0)$ to it is perpendicular to the normal, so their dot product is $0$: $-6(x - 2) + 2(y - 3) - 6(z - 0) = 0$. Multiplying out: $-6x + 12 + 2y - 6 - 6z = 0$, so $-6x + 2y - 6z = -6$. Divide by $-2$: $3x - y + 3z = 3$. Check the point: $6 - 3 + 0 = 3$ ✓.
<<<
:::

:::figure 3d-sphere-tangents
The sphere of radius $2$ at the point where $\\varphi = \\tfrac\\pi3$, $\\theta = -\\tfrac\\pi3$. The dark curves are the two grid curves through it: $\\varphi$ fixed (a circle of latitude) and $\\theta$ fixed (from pole to pole). $\\mathbf r_\\varphi$ is tangent to the pole-to-pole curve (pointing down toward the south pole), and $\\mathbf r_\\theta$ is tangent to the latitude circle. Their cross product $\\mathbf n$ sticks straight out of the sphere. (Arrows drawn at $0.6\\times$, $0.6\\times$ and $0.3\\times$ their lengths.)
:::

:::check
For a graph written as $\\mathbf r(x, y) = \\langle x,\\ y,\\ f(x, y) \\rangle$, what is $\\mathbf r_x \\times \\mathbf r_y$?
- [x] $\\langle -f_x,\\ -f_y,\\ 1 \\rangle$
- [ ] $\\langle f_x,\\ f_y,\\ 1 \\rangle$
  why: Compute it: $\\langle 1, 0, f_x \\rangle \\times \\langle 0, 1, f_y \\rangle = \\langle 0 \\cdot f_y - f_x \\cdot 1,\\ f_x \\cdot 0 - 1 \\cdot f_y,\\ 1 \\cdot 1 - 0 \\cdot 0 \\rangle$. The first two components get minus signs.
- [ ] $\\langle f_x,\\ f_y,\\ -1 \\rangle$
  why: That's the negative of the cross product. It's also normal, but it points down, and the cross product in this order points up (its $z$-component is $1$).
- [ ] $\\langle 0,\\ 0,\\ 1 \\rangle$
  why: That would mean every graph is horizontal. The tilt of the graph shows up in $f_x$ and $f_y$.
???
**Goal.** $\\mathbf r_x \\times \\mathbf r_y$ for $\\mathbf r(x, y) = \\langle x,\\ y,\\ f(x, y) \\rangle$. **Plan.** Find the two partial derivatives of $\\mathbf r$, then use the cross product formula.

1. **$\\mathbf r_x$.** As $x$ moves with $y$ fixed: the first component $x$ changes at rate $1$, the second $y$ at rate $0$, the third $f$ at rate $f_x$. So $\\mathbf r_x = \\langle 1, 0, f_x \\rangle$.
2. **$\\mathbf r_y$.** The same way, $\\mathbf r_y = \\langle 0, 1, f_y \\rangle$.
3. **First component.** $a_2b_3 - a_3b_2 = 0 \\cdot f_y - f_x \\cdot 1 = -f_x$.
4. **Second component.** $a_3b_1 - a_1b_3 = f_x \\cdot 0 - 1 \\cdot f_y = -f_y$.
5. **Third component.** $a_1b_2 - a_2b_1 = 1 \\cdot 1 - 0 \\cdot 0 = 1$.

**Checking with numbers.** For $f = x^2 + y^2$ at $(1, 2)$: $f_x = 2$, $f_y = 4$, so $\\mathbf r_x = \\langle 1, 0, 2 \\rangle$, $\\mathbf r_y = \\langle 0, 1, 4 \\rangle$, and their cross product is $\\langle 0 \\cdot 4 - 2 \\cdot 1,\\ 2 \\cdot 0 - 1 \\cdot 4,\\ 1 \\rangle = \\langle -2, -4, 1 \\rangle = \\langle -f_x, -f_y, 1 \\rangle$ ✓. Its third component is $1 > 0$, so it points up.

**Answer:** $\\langle -f_x,\\ -f_y,\\ 1 \\rangle$.
:::

:::summary Summary
- A **parametric surface** is $\\mathbf r(u, v)$ with two parameters. Graph: $\\langle x, y, f(x, y) \\rangle$. Cylinder: $\\langle a\\cos\\theta, a\\sin\\theta, z \\rangle$. Sphere: $\\langle a\\sin\\varphi\\cos\\theta, a\\sin\\varphi\\sin\\theta, a\\cos\\varphi \\rangle$. Cone: $\\langle r\\cos\\theta, r\\sin\\theta, r \\rangle$.
- To parametrize, fix the coordinate that's constant on the surface and use the other two. To identify, eliminate the parameters.
- $\\mathbf r_u$ and $\\mathbf r_v$ are tangent; $\\mathbf n = \\mathbf r_u \\times \\mathbf r_v$ is normal and gives the tangent plane.

**Common mistakes:**
- Putting the free variable in the wrong slot (like a cylinder around the wrong axis).
- Forgetting to find which $(u, v)$ gives the point before plugging in.
- Sign errors in the middle component of the cross product.
:::
`;export{e as default};