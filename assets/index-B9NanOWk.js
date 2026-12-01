import{t as e}from"./katex-Czw7oHP4.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var t=`:::term level-curve
name: Level curve
sections: 14.1
lecture: 2026-09-02
anchor: level-curves-and-contour-maps
why: They let you read a function of two variables from a flat picture: where the curves crowd together, $f$ changes fast. The [[gradient|gradient]] at a point is perpendicular to the level curve through it.
---
A curve $f(x,y) = c$ along which $f$ keeps the same value. A contour map draws several of them, each labeled with its value.
:::

:::term mixed-partials
name: Mixed partials (Clairaut's Theorem)
lecture: 2026-09-11
anchor: second-partial-derivatives
sections: 14.3
why: It saves work and catches mistakes: $f_{xy}$ and $f_{yx}$ computed both ways should match. It's also why the [[cross-partials|cross-partials test]] works: a [[conservative|conservative]] field $\\langle f_x, f_y \\rangle$ has $P_y = f_{xy} = f_{yx} = Q_x$.
---
If the second partial derivatives are continuous, the order doesn't matter: $f_{xy} = f_{yx}$.
:::

:::term tangent-plane
name: Tangent plane
lecture: 2026-09-21
anchor: tangent-planes-to-level-surfaces
sections: 14.4, 14.6
why: It's the best flat estimate of a surface near a point, which is what [[linear-approximation|linear approximation]] uses. Its normal is the [[gradient|gradient]], so finding it comes down to computing $\\nabla F$.
---
The plane that best fits a surface at a point. For a level surface $F(x,y,z) = k$, its normal vector is $\\nabla F(P)$: $\\;F_x(P)(x - x_0) + F_y(P)(y - y_0) + F_z(P)(z - z_0) = 0$.
:::

:::term chain-rule
name: Chain rule (several variables)
lecture: 2026-09-18
anchor: more-on-the-chain-rule
sections: 14.5
why: It finds how fast something changes along a moving path, like temperature along a route. It's the step behind [[directional-derivative|directional derivatives]] ($D_{\\mathbf u} f = \\nabla f \\cdot \\mathbf u$) and implicit differentiation.
---
For $z = f(x,y)$ with $x$ and $y$ depending on $t$: $\\dfrac{dz}{dt} = f_x \\dfrac{dx}{dt} + f_y \\dfrac{dy}{dt}$. With more variables, multiply along each path of a tree diagram and add the paths.
:::

:::term directional-derivative
name: Directional derivative
lecture: 2026-09-18
anchor: directional-derivatives
sections: 14.6
why: It answers "how fast does $f$ change if I move this way?" for any direction, not just along the axes. Its largest value is the length of the [[gradient|gradient]], reached when $\\mathbf u$ points along $\\nabla f$.
---
How fast $f$ changes as you move from a point in the direction of a **unit** vector $\\mathbf u$: $D_{\\mathbf u} f = \\nabla f \\cdot \\mathbf u$.
:::

:::term gradient
name: Gradient
lecture: 2026-09-18
anchor: the-gradient
sections: 14.6
why: It packs all the slopes into one vector. It gives [[directional-derivative|directional derivatives]], the normal to [[level-curve|level curves]] and [[tangent-plane|tangent planes]], the [[critical-point|critical points]] (where it's $\\mathbf 0$), and [[lagrange-multipliers|Lagrange multipliers]]; a [[conservative|conservative]] field is a gradient.
---
The vector of partial derivatives, $\\nabla f = \\langle f_x, f_y \\rangle$ (add $f_z$ in 3D). It points in the direction $f$ increases fastest, and its length is that rate.
:::

:::term critical-point
name: Critical point
lecture: 2026-09-21
anchor: where-the-gradient-is-zero
sections: 14.7
why: Inside a region, they're the only places a function can have a local max or min, so optimization starts by finding them. The second derivative test then sorts them into maxima, minima, and saddles.
---
A point where $\\nabla f = \\mathbf 0$ (or a partial derivative doesn't exist). Local maxima and minima can only happen at critical points, but a critical point can also be a saddle.
:::

:::term lagrange-multipliers
name: Lagrange multipliers
lecture: 2026-09-30
anchor: the-method
sections: 14.8
why: It finds the largest and smallest values of $f$ on a curve or surface, like the boundary of a region, without solving the constraint for one variable. It works because at those points the [[gradient|gradients]] of $f$ and $g$ are parallel.
---
To find the max and min of $f$ on a constraint $g = c$, solve $\\nabla f = \\lambda \\nabla g$ together with $g = c$, then compare $f$ at every solution.
:::

:::term vector-function
name: Vector function
lecture: 2026-10-02
anchor: curves-as-vector-functions
sections: 13.1
why: It describes motion and curves in space: its derivative is the velocity, whose length is the [[speed|speed]]. [[arc-length|Arc length]] and [[line-integral|line integrals]] are computed by plugging one in.
---
A function $\\mathbf r(t) = \\langle x(t), y(t), z(t) \\rangle$ that gives a point for each $t$, tracing out a curve as $t$ changes.
:::

:::term arc-length
name: Arc length
lecture: 2026-10-02
anchor: arc-length
sections: 13.3
why: It measures how long a curved path is, by adding up [[speed|speed]] over time. With a function $f$ inside, the same idea gives the [[scalar-line-integral|line integral of a function]].
---
The length of a curve: $L = \\displaystyle\\int_a^b \\lVert \\mathbf r'(t) \\rVert\\, dt$.
:::

:::term speed
name: Speed
lecture: 2026-10-02
anchor: velocity-speed-and-acceleration
sections: 13.4
why: It's what [[arc-length|arc length]] adds up, and the stretch factor $\\lVert \\mathbf r'(t) \\rVert$ in a [[scalar-line-integral|line integral of a function]]. Constant speed with a changing direction still means acceleration, because the velocity vector changes.
---
The length of the velocity vector, $\\lVert \\mathbf r'(t) \\rVert$. Speed is a number, while velocity $\\mathbf r'(t)$ is a vector.
:::

:::term scalar-line-integral
name: Line integral of a function
lecture: 2026-10-05
anchor: integrating-a-function-along-a-curve
sections: 16.2
why: It adds up a quantity along a curve: the mass of a wire, a curve's length (with $f = 1$), or an average value. Unlike the [[line-integral|line integral of a vector field]], its value doesn't depend on which way you trace the curve.
---
Adds up $f$ along a curve: $\\displaystyle\\int_C f\\, ds = \\int_a^b f(\\mathbf r(t))\\, \\lVert \\mathbf r'(t) \\rVert\\, dt$. Gives mass, length, or averages. Direction doesn't matter.
:::

:::term vector-field
name: Vector field
lecture: 2026-10-07
anchor: what-a-vector-field-is
sections: 16.1
why: It describes something with a direction at every point: a fluid's flow, wind, or a force like gravity or an electric field. [[line-integral|Line integrals]], [[flux|flux]], [[divergence|divergence]], and [[curl|curl]] all measure vector fields.
---
A rule that attaches a vector to every point: $\\mathbf{F}(x,y) = \\langle P(x,y),\\, Q(x,y) \\rangle$. For example, $\\langle -y, x \\rangle$ puts the vector $\\langle 0, 1 \\rangle$ at the point $(1, 0)$. In 3D there's a third component $R$.
:::

:::term flowline
name: Flowline
lecture: 2026-10-07
anchor: flowlines
sections: 16.1
why: It's the path a particle follows if it moves with the [[vector-field|field]], so it shows what the field does over time. Drawing a few shows whether a field circles around a point or spreads out from it.
---
A path that follows the arrows of a vector field: $\\mathbf r'(t) = \\mathbf F(\\mathbf r(t))$ for every $t$. Also called a streamline or integral curve.
:::

:::term line-integral
name: Line integral (of a vector field)
lecture: 2026-10-07
anchor: line-integrals-of-vector-fields
sections: 16.2
why: It computes the work a force does along a path, or how much a flow circulates around a loop. For a [[conservative|conservative]] field the [[ftli|Fundamental Theorem for Line Integrals]] gives it from the endpoints; around a [[closed-curve|closed curve]], Green's Theorem or [[stokes-theorem|Stokes' Theorem]] can turn it into a double or surface integral.
---
Adds up how much $\\mathbf F$ pushes along a path $C$: $\\displaystyle\\int_C \\mathbf{F}\\cdot d\\mathbf{r} = \\int_a^b \\mathbf{F}(\\mathbf{r}(t))\\cdot \\mathbf{r}'(t)\\,dt$. If $\\mathbf F$ is a force, this is the work done. Reversing $C$ flips the sign.
:::

:::term conservative
name: Conservative
lecture: 2026-10-09
anchor: path-independence
sections: 16.3
why: Line integrals of a conservative field depend only on the endpoints, so they come from a [[potential-function|potential function]] instead of a parametrization. Gravity and the electric field of fixed charges are conservative, which is why they have potential energy.
---
A vector field is conservative if it's the gradient of some function: $\\mathbf{F} = \\nabla f$.
:::

:::term potential-function
name: Potential function
lecture: 2026-10-09
anchor: path-independence
sections: 16.3
why: Once you have it, every [[line-integral|line integral]] of $\\mathbf F$ is just $f(\\text{end}) - f(\\text{start})$, by the [[ftli|Fundamental Theorem for Line Integrals]]. In physics it's potential energy, up to a minus sign.
---
A function $f$ with $\\nabla f = \\mathbf{F}$. Its partial derivatives are the components of $\\mathbf F$: $f_x = P$ and $f_y = Q$. It's only determined up to adding a constant.
:::

:::term ftli
name: Fundamental Theorem for Line Integrals
lecture: 2026-10-09
anchor: the-fundamental-theorem-for-line-integrals
sections: 16.3
why: It turns a line integral of a gradient into two function values, with no parametrization at all. It's why [[conservative|conservative]] fields are [[path-independent|path independent]] and give $0$ around every [[closed-curve|closed curve]].
---
If $C$ goes from $A$ to $B$, then $\\displaystyle\\int_C \\nabla f \\cdot d\\mathbf{r} = f(B) - f(A)$. The calculus I "antiderivative at the endpoints" idea, for paths.
:::

:::term path-independent
name: Path independent
lecture: 2026-10-09
anchor: path-independence
sections: 16.3
why: It means you may pick the easiest path, or skip paths and use a [[potential-function|potential function]]. On an [[open-region|open]], [[connected-region|connected]] region, path independent is the same as [[conservative|conservative]].
---
$\\int_C \\mathbf{F}\\cdot d\\mathbf{r}$ depends only on where $C$ starts and ends, not the route. Same thing as: the integral around every closed loop is $0$.
:::

:::term cross-partials
name: Cross-partials test
lecture: 2026-10-12
anchor: a-necessary-condition
sections: 16.3
why: It's the quick check for whether a field is [[conservative|conservative]] before you look for a [[potential-function|potential function]]. Failing proves "not conservative"; passing proves it only on a [[simply-connected|simply connected]] region.
---
Compare $P_y$ with $Q_x$ (in 3D also $P_z$ with $R_x$ and $Q_z$ with $R_y$). Conservative fields always pass. On a domain with no holes, passing means conservative.
:::

:::term simply-connected
name: Simply connected
lecture: 2026-10-12
anchor: is-the-condition-enough
sections: 16.3
why: It's the condition that makes passing the [[cross-partials|cross-partials test]] (zero [[curl|curl]]) enough to prove a field is [[conservative|conservative]]. With a hole, like the plane minus the origin, a field can pass the test and still circle around the hole.
---
A region that's in one piece and has no holes, so any closed loop inside it can be shrunk continuously to a single point without leaving the region. The plane minus the origin is **not** simply connected.
:::

:::term closed-curve
name: Closed curve
lecture: 2026-10-14
anchor: closed-loops
sections: 16.3
why: Integrals around closed curves are where Green's Theorem and [[stokes-theorem|Stokes' Theorem]] apply, and a [[conservative|conservative]] field gives $0$ around every one.
---
A curve that ends where it starts, like a circle. Integrals around closed curves are written $\\oint_C$.
:::

:::term double-integral
name: Double integral
lecture: 2026-10-16
anchor: volume-as-a-sum-of-boxes
sections: 15.1
why: It adds up a quantity spread over a flat region: area, the volume under a surface, mass, or an average value. It's computed as an [[iterated-integral|iterated integral]], often in [[polar-coordinates|polar coordinates]], and Green's Theorem turns some line integrals into double integrals.
---
$\\iint_R f\\, dA$, the limit of sums of boxes $f(x_{ij}^*, y_{ij}^*)\\, \\Delta A$ over small pieces of $R$. When $f \\ge 0$ it's the volume under the graph of $f$ above $R$; with $f = 1$ it's the area of $R$.
:::

:::term iterated-integral
name: Iterated integral
lecture: 2026-10-16
anchor: computing-it-iterated-integrals
sections: 15.1
why: It's how every double and triple integral is actually computed by hand. Which variable goes inside matters: switching the order can turn an inside integral with no formula in ordinary functions, like $\\int e^{x^3}\\,dx$, into one you can do.
---
Two one-variable integrals, one inside the other, like $\\int_a^b \\int_c^d f(x, y)\\, dy\\, dx$. The inside integral holds the other variable constant. On a rectangle, either order equals the double integral (Fubini's Theorem).
:::

:::term polar-coordinates
name: Polar coordinates
lecture: 2026-10-19
anchor: disks-switching-to-polar-coordinates
sections: 10.3, 15.3
why: They turn disks, rings, and pie slices into rectangles in $r$ and $\\theta$, so the limits become numbers. The extra $r$ in $dA = r\\,dr\\,d\\theta$ is the [[jacobian|Jacobian]] of the change.
---
A point's distance $r$ from the origin and its angle $\\theta$ from the positive $x$-axis: $x = r\\cos\\theta$, $y = r\\sin\\theta$, so $x^2 + y^2 = r^2$. In a double integral, $dA = r\\, dr\\, d\\theta$.
:::

:::term center-of-mass
name: Center of mass
lecture: 2026-10-23
anchor: mass-and-center-of-mass
sections: 15.4
why: It's where an object balances, which lets physics treat the whole object as one point. It's computed with [[double-integral|double integrals]] (or [[triple-integral|triple integrals]] for solids), and symmetry often gives one coordinate with no integral at all.
---
The point where an object balances: $\\bar x = \\frac1m \\iint_D x\\rho\\, dA$ and $\\bar y = \\frac1m \\iint_D y\\rho\\, dA$, with mass $m = \\iint_D \\rho\\, dA$. With uniform density it's the centroid, the average of $x$ and of $y$ over the shape.
:::

:::term triple-integral
name: Triple integral
lecture: 2026-10-26
anchor: adding-up-over-a-solid
sections: 15.6
why: It adds up something spread through a solid: volume, mass from a density, or an average. Round solids are easier in [[cylindrical-coordinates|cylindrical]] or [[spherical-coordinates|spherical coordinates]], and the [[divergence-theorem|Divergence Theorem]] turns flux through a closed surface into a triple integral.
---
$\\iiint_E f\\, dV$, the limit of sums of $f \\cdot \\Delta V$ over small boxes filling a solid $E$. With $f = 1$ it's the volume; with $f$ a density, the mass. Computed as three single integrals, innermost first.
:::

:::term cylindrical-coordinates
name: Cylindrical coordinates
lecture: 2026-10-28
anchor: cylindrical-coordinates
sections: 15.7
why: They give simple limits for solids around the $z$-axis: cylinders, cones, and paraboloids. They're [[polar-coordinates|polar coordinates]] plus a height, so the extra $r$ in $dV$ is the same one as in polar.
---
Polar coordinates for $(x, y)$ with $z$ kept: $x = r\\cos\\theta$, $y = r\\sin\\theta$, $z = z$. Here $r$ is the distance from the $z$-axis and $\\theta$ the angle around it. A small piece has volume $dV = r\\, dz\\, dr\\, d\\theta$.
:::

:::term spherical-coordinates
name: Spherical coordinates
lecture: 2026-10-28
anchor: spherical-coordinates
sections: 15.8
why: They give constant limits for balls, spherical shells, and ice-cream cones. The $\\rho^2\\sin\\varphi$ in $dV$ is the [[jacobian|Jacobian]] of the change, the 3D version of polar's $r$.
---
$\\rho$ is the distance to the origin, $\\theta$ the angle around the $z$-axis, and $\\varphi$ the angle down from the positive $z$-axis: $x = \\rho\\sin\\varphi\\cos\\theta$, $y = \\rho\\sin\\varphi\\sin\\theta$, $z = \\rho\\cos\\varphi$. A small piece has volume $dV = \\rho^2\\sin\\varphi\\, d\\rho\\, d\\varphi\\, d\\theta$.
:::

:::term jacobian
name: Jacobian
lecture: 2026-10-30
anchor: the-jacobian-how-much-areas-stretch
sections: 15.9
why: It's the correction factor in every change of variables: leave it out and the integral in the new variables gives the wrong answer. The $r$ in [[polar-coordinates|polar]] and the $\\rho^2\\sin\\varphi$ in [[spherical-coordinates|spherical coordinates]] are both Jacobians.
---
$\\dfrac{\\partial(x, y)}{\\partial(u, v)} = x_u y_v - x_v y_u$. Its absolute value is how much a transformation stretches small areas, so $dA = \\left|\\dfrac{\\partial(x, y)}{\\partial(u, v)}\\right| du\\, dv$. For polar coordinates it's $r$.
:::

:::term parametric-surface
name: Parametric surface
lecture: 2026-11-04
anchor: parametric-surfaces
sections: 16.6
why: It's how a curved surface is described so you can integrate over it. Its normal $\\mathbf r_u \\times \\mathbf r_v$ gives both the area factor in a [[surface-integral|surface integral]] and the direction used for [[flux|flux]].
---
A surface written with two parameters, $\\mathbf r(u, v) = \\langle x(u, v), y(u, v), z(u, v) \\rangle$. Its partial derivatives $\\mathbf r_u$ and $\\mathbf r_v$ are tangent to it, and $\\mathbf r_u \\times \\mathbf r_v$ is normal to it.
:::

:::term surface-integral
name: Surface integral
lecture: 2026-11-06
anchor: integrals-over-a-surface
sections: 16.7
why: It adds up a quantity over a curved surface: surface area, the mass of a thin shell, or, with $\\mathbf F \\cdot \\mathbf n$, the [[flux|flux]] through it. It becomes a double integral over the parameters of a [[parametric-surface|parametric surface]].
---
$\\iint_S f\\, dS = \\iint_D f(\\mathbf r(u, v))\\,|\\mathbf r_u \\times \\mathbf r_v|\\, du\\, dv$: adds up $f$ times the area of each small patch of the surface. With $f = 1$ it's the surface area.
:::

:::term flux
name: Flux
lecture: 2026-11-11
anchor: flux-across-a-curve
sections: 16.4, 16.7, 16.9
why: It measures how much of a flow (a fluid, heat, an electric field) passes through a curve or surface. The [[divergence-theorem|Divergence Theorem]] and [[gauss-law|Gauss's Law]] compute it, and [[stokes-theorem|Stokes' Theorem]] turns the flux of a [[curl|curl]] into a line integral.
---
How much of a field flows **across** a curve or surface, outward: $\\oint_C \\mathbf F \\cdot \\mathbf n\\, ds$ in the plane, $\\iint_S \\mathbf F \\cdot \\mathbf n\\, dS$ in space. For a counterclockwise curve, $\\oint_C \\mathbf F \\cdot \\mathbf n\\, ds = \\oint_C P\\, dy - Q\\, dx$.
:::

:::term divergence
name: Divergence
lecture: 2026-11-13
anchor: divergence
sections: 16.5
why: It says whether a point is a source (flow coming out) or a drain. Added up over a solid, it gives the outward [[flux|flux]] through the solid's boundary: that's the [[divergence-theorem|Divergence Theorem]].
---
$\\operatorname{div}\\mathbf F = \\nabla \\cdot \\mathbf F = P_x + Q_y + R_z$, a number at each point: the rate at which a flow spreads out from there, per unit area or volume. Positive at a source, negative at a drain.
:::

:::term curl
name: Curl
lecture: 2026-11-13
anchor: curl
sections: 16.5
why: It measures how much a field spins at each point. On all of space, a field with zero curl is conservative, so its line integrals depend only on the endpoints, and [[stokes-theorem|Stokes' Theorem]] turns the circulation around a loop into the flux of the curl.
---
$\\operatorname{curl}\\mathbf F = \\nabla \\times \\mathbf F = \\langle R_y - Q_z,\\ P_z - R_x,\\ Q_x - P_y \\rangle$, a vector at each point: the axis and strength of the rotation there. A gradient field has zero curl.
:::

:::term divergence-theorem
name: Divergence Theorem
lecture: 2026-11-16
anchor: the-divergence-theorem
sections: 16.9
why: It turns a flux integral over a closed surface into a triple integral of the [[divergence|divergence]], which is usually easier (or the other way around). It's the 3D version of the flux form of Green's Theorem, and it's the step behind [[gauss-law|Gauss's Law]].
---
For a solid $E$ with closed boundary surface $S$ and the outward normal: $\\iint_S \\mathbf F \\cdot \\mathbf n\\, dS = \\iiint_E \\operatorname{div}\\mathbf F\\, dV$. The flux out through the skin equals the total of the sources inside.
:::

:::term octant
name: Octant
lecture: 2026-08-24
anchor: three-axes
sections: 12.1
why: It names which part of space a region is in. "In the first octant" in a problem means $x, y, z \\ge 0$, which sets the limits of a [[triple-integral|triple integral]].
---
One of the eight pieces the three coordinate planes cut space into, one for each choice of sign of $x$, $y$, and $z$. The **first octant** has all three positive.
:::

:::term sphere
name: Sphere
lecture: 2026-08-24
anchor: spheres
sections: 12.1
why: It's the basic round surface: it bounds solids in [[triple-integral|triple integrals]], it's $\\rho = $ constant in [[spherical-coordinates|spherical coordinates]], and it's the surface in many [[flux|flux]] problems.
---
Every point at distance $r$ from a center $(h, k, l)$: $\\;(x - h)^2 + (y - k)^2 + (z - l)^2 = r^2$. Complete the square to find the center and radius from an expanded equation.
:::

:::term vector
name: Vector
lecture: 2026-08-26
anchor: vectors
sections: 12.2
why: Every quantity with a direction is a vector: velocity, force, a [[gradient|gradient]], a [[normal-vector|normal vector]]. The [[dot-product|dot product]] and [[cross-product|cross product]] are the two ways to multiply them.
---
A size together with a direction, written $\\langle a, b, c \\rangle$: a move of $a$ in $x$, $b$ in $y$, and $c$ in $z$. The vector from $P$ to $Q$ is $Q - P$, and its length is $\\sqrt{a^2 + b^2 + c^2}$.
:::

:::term dot-product
name: Dot product
lecture: 2026-08-26
anchor: the-dot-product
sections: 12.3
why: It measures how much two vectors point the same way: it gives angles, tests for [[orthogonal|perpendicular]] vectors, computes work, and gives [[directional-derivative|directional derivatives]] ($\\nabla f \\cdot \\mathbf u$).
---
$\\langle a_1, b_1, c_1 \\rangle \\cdot \\langle a_2, b_2, c_2 \\rangle = a_1a_2 + b_1b_2 + c_1c_2$, a number. It also equals $|\\mathbf u|\\,|\\mathbf v|\\cos\\theta$, where $\\theta$ is the angle between the vectors.
:::

:::term orthogonal
name: Orthogonal
lecture: 2026-08-26
anchor: the-angle-between-two-vectors
sections: 12.3
why: Perpendicular directions show up everywhere: a [[normal-vector|normal vector]] is orthogonal to its plane, and the [[gradient|gradient]] is orthogonal to [[level-curve|level curves]]. A dot product of $0$ is the quick test.
---
Perpendicular. Two nonzero vectors are orthogonal exactly when their dot product is $0$.
:::

:::term normal-vector
name: Normal vector
lecture: 2026-08-28
anchor: equations-of-a-plane
sections: 12.5
why: It pins down a plane's tilt, so a plane needs just a normal and one point. Normals also give [[tangent-plane|tangent planes]] (from the [[gradient|gradient]]) and the direction for [[flux|flux]] through a surface.
---
A vector perpendicular to a plane. The plane $ax + by + cz = d$ has normal vector $\\langle a, b, c \\rangle$.
:::

:::term cross-product
name: Cross product
lecture: 2026-08-31
anchor: the-cross-product
sections: 12.4
why: It builds a vector perpendicular to two others, which gives a [[normal-vector|normal vector]] to a plane or a [[parametric-surface|parametric surface]]. Its length is the area of the parallelogram the two vectors make, which is where surface area comes from.
---
$\\mathbf u \\times \\mathbf v = \\langle u_2 v_3 - u_3 v_2,\\; u_3 v_1 - u_1 v_3,\\; u_1 v_2 - u_2 v_1 \\rangle$, a vector perpendicular to both $\\mathbf u$ and $\\mathbf v$. Its length $|\\mathbf u|\\,|\\mathbf v|\\sin\\theta$ is the area of the parallelogram they make.
:::

:::term quadric-surface
name: Quadric surface
lecture: 2026-09-04
anchor: quadric-surfaces
sections: 12.6
why: These are the standard curved surfaces in problems: they bound solids in [[triple-integral|triple integrals]] and appear in [[surface-integral|surface integrals]]. Recognizing one from its equation tells you its shape, and which coordinates will make it simple.
---
The surface of an equation with $x^2$, $y^2$, $z^2$: an ellipsoid, an elliptic or hyperbolic paraboloid, a cone, or a hyperboloid of one or two sheets. Tell them apart by which variables are squared, the signs, and what the equation equals.
:::

:::term partial-derivative
name: Partial derivative
lecture: 2026-09-11
anchor: partial-derivatives
sections: 14.3
why: It's the building block of multivariable calculus: the [[gradient|gradient]], [[tangent-plane|tangent planes]], the [[chain-rule|chain rule]], and [[critical-point|critical points]] all start from partial derivatives.
---
$f_x$ is how fast $f$ changes when only $x$ changes: differentiate in $x$ while $y$ acts like a number. It's the slope of the graph's slice at a fixed $y$. $f_y$ is the same with the roles swapped.
:::

:::term linear-approximation
name: Linear approximation
lecture: 2026-09-14
anchor: linear-approximation
sections: 14.4
why: It estimates a function's value near a point you know, using only the value there and two slopes. It's the [[tangent-plane|tangent plane]] standing in for the surface, and the idea behind the [[chain-rule|chain rule]].
---
Near $(a, b)$, $f(x, y) \\approx f(a, b) + f_x(a, b)\\,\\Delta x + f_y(a, b)\\,\\Delta y$: the tangent plane's height used as an estimate of $f$.
:::

:::term stokes-theorem
name: Stokes' Theorem
lecture: 2026-11-30
anchor: stokes-theorem
sections: 16.8
why: It turns a line integral around a loop into the [[flux|flux]] of the [[curl|curl]] through any surface with that loop as its edge (or the reverse), so you can pick the easier side. It's the 3D version of Green's Theorem, and it shows why a field with zero curl on a region with no holes has zero circulation.
---
$\\oint_C \\mathbf F \\cdot d\\mathbf r = \\iint_S \\operatorname{curl}\\mathbf F \\cdot \\mathbf n\\, dS$: the circulation around a surface's edge equals the flux of the curl through it, with the edge traced so your right thumb along $\\mathbf n$ curls your fingers along it.
:::

:::term open-region
name: Open region
lecture: 2026-12-04
anchor: topology-101-open-connected-simply-connected
sections: 16.3
why: Theorems like "path independent means conservative" need an open region, so that from every point you can step a little in every direction. It's one of the conditions to check before using them.
---
A region where every point has a small ball (or disk, in the plane) around it that stays inside the region. The boundary is not part of an open region. Example: the points with $x^2 + y^2 + z^2 < 4$.
:::

:::term connected-region
name: Connected region
lecture: 2026-12-04
anchor: topology-101-open-connected-simply-connected
sections: 16.3
why: On a connected region a [[potential-function|potential function]] is determined up to one constant, and path independence means [[conservative|conservative]]. Without it, each separate piece could have its own constant.
---
A region where any two points can be joined by a path that stays inside the region. Two separate balls are not connected.
:::

:::term gauss-law
name: Gauss's Law
lecture: 2026-12-07
anchor: gauss-s-law
sections: 16.9
why: It finds an electric field from the charges that make it, using symmetry: for a point charge, the [[flux|flux]] through a sphere gives the inverse-square law. It's the [[divergence-theorem|Divergence Theorem]] applied to $\\nabla \\cdot \\mathbf E = \\rho_c/\\varepsilon_0$.
---
For any closed surface $S$ with outward normals, $\\iint_S \\mathbf E\\cdot d\\mathbf S = Q_{\\text{inside}}/\\varepsilon_0$: the flux of the electric field equals the total charge inside divided by $\\varepsilon_0$. Charges outside $S$ add no net flux. With the Divergence Theorem it becomes $\\nabla\\cdot\\mathbf E = \\rho_c/\\varepsilon_0$.
:::

:::term maxwell-equations
name: Maxwell's equations
lecture: 2026-12-09
anchor: the-four-equations-at-a-glance
why: They describe all of electricity and magnetism, and together they predict light as a wave moving at speed $1/\\sqrt{\\mu_0\\varepsilon_0}$. Each one uses [[divergence|divergence]] or [[curl|curl]], and the [[divergence-theorem|Divergence Theorem]] and [[stokes-theorem|Stokes' Theorem]] turn them into statements about flux and circulation.
---
The four laws of electricity and magnetism: $\\nabla\\cdot\\mathbf E = \\rho_c/\\varepsilon_0$, $\\nabla\\cdot\\mathbf B = 0$, $\\nabla\\times\\mathbf E = -\\partial\\mathbf B/\\partial t$, and $\\nabla\\times\\mathbf B = \\mu_0\\mathbf J + \\mu_0\\varepsilon_0\\,\\partial\\mathbf E/\\partial t$. The Divergence Theorem turns the first two into closed-surface fluxes, and Stokes' Theorem turns the last two into loop integrals.
:::

:::term faraday-law
name: Faraday's law
lecture: 2026-12-09
anchor: row-3-faraday-s-law
why: It's how generators and transformers work: a changing magnetic field pushes current around a loop. It's [[stokes-theorem|Stokes' Theorem]] applied to $\\nabla \\times \\mathbf E = -\\partial \\mathbf B/\\partial t$, and one of [[maxwell-equations|Maxwell's equations]].
---
$\\oint_C \\mathbf E\\cdot d\\mathbf r = -\\dfrac{d}{dt}\\iint_D \\mathbf B\\cdot d\\mathbf S$, or $\\nabla\\times\\mathbf E = -\\partial\\mathbf B/\\partial t$: a changing magnetic flux through a loop makes an electric field that circles the loop. For example, $\\mathbf B = \\langle 0, 0, t \\rangle$ through the unit disk gives $\\oint_C \\mathbf E\\cdot d\\mathbf r = -\\pi$.
:::
`,n=`:::term sample-space
name: Sample space
lecture: 2026-11-23
anchor: sample-spaces-and-events
sections: 2.2
why: Every probability starts by listing what can happen: with equally likely outcomes, $P(A) = \\frac{\\text{outcomes in } A}{\\text{outcomes in } S}$, so a wrong sample space gives wrong probabilities. [[random-variable|Random variables]] attach a number to each outcome.
---
The set of all possible outcomes of an experiment. For example, rolling one die has sample space $\\{1, 2, 3, 4, 5, 6\\}$, and rolling two dice has $36$ outcomes, the pairs (red, blue).
:::

:::term conditional-probability
name: Conditional probability
lecture: 2026-11-25
anchor: conditional-probability
sections: 3.2
why: It updates a probability when you learn something, which is the idea behind Bayes' rule and reading a medical test. It defines [[independent-events|independence]] and leads to [[conditional-expectation|conditional expectation]].
---
$P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$: the probability of $A$ once you know $B$ happened. For example, if a die shows an even number, the chance it is $6$ is $\\tfrac13$.
:::

:::term independent-events
name: Independent events
lecture: 2026-11-25
anchor: independent-events
sections: 3.4
why: Independence lets you multiply probabilities, which is how the [[binomial-distribution|binomial]] and [[geometric-distribution|geometric]] formulas are built. Treating dependent events as independent, like cards drawn without putting them back, is a common mistake.
---
Two events where knowing one happened doesn't change the probability of the other: $P(A \\text{ and } B) = P(A)\\,P(B)$. For example, the two dice in a roll of two dice.
:::

:::term random-variable
name: Random variable
lecture: 2026-11-30
anchor: random-variables-and-their-distribution
sections: 4.1
why: It turns outcomes into numbers, so you can compute an average and a spread: its [[expected-value|expected value]] and [[variance|variance]]. Every named distribution, like the [[binomial-distribution|binomial]] or the [[normal-distribution|normal]], describes a random variable.
---
A number decided by the outcome of an experiment, written with a capital letter like $X$. For example, the number of heads in $3$ coin flips: $HTH$ gives $X = 2$.
:::

:::term expected-value
name: Expected value
lecture: 2026-11-30
anchor: expected-value
sections: 4.3
why: It's the long-run average, the one number that summarizes a random variable, and decisions like whether a game is worth playing compare expected values. It adds over sums, even dependent ones, which makes expected counts easy, and the [[law-of-large-numbers|law of large numbers]] says averages approach it.
---
$E[X] = \\sum x\\, p(x)$: each value times its probability, added up. It is the long-run average of $X$. For example, one roll of a die has $E[X] = 3.5$.
:::

:::term variance
name: Variance
lecture: 2026-11-30
anchor: variance-and-standard-deviation
sections: 4.5
why: It measures how spread out a random variable is around its [[expected-value|expected value]]. Variances of independent variables add, which gives the $\\sigma/\\sqrt n$ spread of averages in the [[central-limit-theorem|central limit theorem]]; for dependent ones, add $2\\operatorname{Cov}$ ([[covariance|covariance]]).
---
$\\operatorname{Var}(X) = E[(X - \\mu)^2] = E[X^2] - \\mu^2$: the expected squared distance of $X$ from its mean. Its square root is the standard deviation. For example, one roll of a die has variance $\\tfrac{35}{12} \\approx 2.92$.
:::

:::term binomial-distribution
name: Binomial distribution
lecture: 2026-12-02
anchor: the-binomial-distribution
sections: 4.6
why: It counts successes in repeated yes-or-no tries: free throws made, defective parts, correct guesses. For large $n$ it's close to a [[normal-distribution|normal]], and for large $n$ with small $p$ it's close to a [[poisson-distribution|Poisson]].
---
The number of successes in $n$ independent tries, each succeeding with probability $p$: $P(X = k) = \\binom nk p^k (1 - p)^{n - k}$, with mean $np$. For example, the number of heads in $4$ coin flips.
:::

:::term geometric-distribution
name: Geometric distribution
lecture: 2026-12-02
anchor: the-geometric-distribution
sections: 4.8
why: It models waiting for the first success, like rolling until a $6$. It has no memory (after failures, the wait starts over), the whole-number version of the [[exponential-distribution|exponential distribution]].
---
The number of independent tries until the first success: $P(X = k) = (1 - p)^{k - 1} p$, with mean $\\tfrac1p$. For example, rolling a die until a $6$ takes $6$ rolls on average.
:::

:::term poisson-distribution
name: Poisson distribution
lecture: 2026-12-02
anchor: the-poisson-distribution
sections: 4.7
why: It counts events that happen at an average rate with no fixed number of tries: calls per hour, typos per page. The wait between events is [[exponential-distribution|exponential]], and it approximates the [[binomial-distribution|binomial]] when $n$ is large and $p$ is small.
---
The count of rare, independent events at an average rate $\\lambda$: $P(X = k) = e^{-\\lambda} \\tfrac{\\lambda^k}{k!}$, with mean and variance both $\\lambda$. For example, typos on a page.
:::

:::term hypergeometric-distribution
name: Hypergeometric distribution
lecture: 2026-12-02
anchor: the-hypergeometric-distribution
sections: 4.8
why: It's the right count for drawing without putting things back, like cards from a deck or a sample of parts. Using the [[binomial-distribution|binomial]] there is a common mistake, because each draw changes the chances for the next.
---
The number of successes in $n$ draws without replacement from $N$ items, $K$ of them successes: $P(X = k) = \\binom Kk \\binom{N-K}{n-k} / \\binom Nn$. For example, the number of aces in a $5$-card hand.
:::

:::term density-function
name: Density function
lecture: 2026-12-04
anchor: densities-probability-is-area
sections: 5.1
why: It's how probability works for measurements like time or height, where any single exact value has probability $0$: probabilities are areas under it. [[expected-value|Expected values]] become integrals of $x\\,f(x)$.
---
For a continuous random variable, the function $f$ whose areas are probabilities: $P(a \\le X \\le b) = \\int_a^b f(x)\\,dx$. It is never negative and has total area $1$. For example, $f(x) = \\tfrac x2$ on $[0, 2]$.
:::

:::term cumulative-distribution-function
name: Cumulative distribution function
lecture: 2026-12-04
anchor: the-cumulative-distribution-function
sections: 4.10
why: It gives the probability of an interval by subtracting, $P(a < X \\le b) = F(b) - F(a)$, for any kind of random variable. Differentiating it gives the [[density-function|density]], and it's the first step in finding the distribution of a function of $X$.
---
$F(x) = P(X \\le x)$, the probability that $X$ is at most $x$. For a continuous $X$, $F' = f$. For example, one die has $F(3.5) = \\tfrac12$.
:::

:::term uniform-distribution
name: Uniform distribution
lecture: 2026-12-04
anchor: the-uniform-distribution
sections: 5.3
why: Its [[density-function|density]] is flat, so it models "any value in this range is equally likely": a random arrival time, or a random number between $0$ and $1$. Computers start from uniform random numbers to simulate other distributions.
---
A continuous random variable equally likely to be anywhere in $[a, b]$: density $\\tfrac{1}{b - a}$, mean $\\tfrac{a + b}{2}$. For example, the wait for a bus that comes every $15$ minutes is uniform on $[0, 15]$.
:::

:::term exponential-distribution
name: Exponential distribution
lecture: 2026-12-04
anchor: the-exponential-distribution
sections: 5.5
why: It models waiting times between random events, like calls or failures. Its lack of memory makes conditional questions easy, and it's the wait between [[poisson-distribution|Poisson]] events and the continuous version of the [[geometric-distribution|geometric]].
---
The waiting time until the next event when events happen at rate $\\lambda$: $P(X > x) = e^{-\\lambda x}$, mean $\\tfrac1\\lambda$. It has no memory. For example, the wait for the next call at $3$ calls per minute averages $\\tfrac13$ minute.
:::

:::term normal-distribution
name: Normal distribution
lecture: 2026-12-07
anchor: the-normal-distribution
sections: 5.4
why: It appears whenever many small independent effects add up, which is what the [[central-limit-theorem|central limit theorem]] says. One table of $\\Phi$ handles every normal, by way of the [[z-score|z-score]].
---
The bell curve $N(\\mu, \\sigma^2)$, symmetric around its mean $\\mu$, with standard deviation $\\sigma$. About $68\\%$ of values are within $1$ standard deviation of the mean. For example, exam scores with mean $70$ and standard deviation $10$.
:::

:::term z-score
name: Z-score
lecture: 2026-12-07
anchor: standardizing-one-table-for-every-normal
sections: 5.4
why: It turns any normal into the standard one, so one $\\Phi$ table gives every probability. It also compares values on different scales: $1.5$ standard deviations above average means the same thing on any test.
---
$z = \\dfrac{x - \\mu}{\\sigma}$: how many standard deviations $x$ is above the mean. For a normal $X$, $P(X \\le x) = \\Phi(z)$. For example, a score of $85$ with mean $70$ and standard deviation $10$ has $z = 1.5$.
:::

:::term joint-density
name: Joint density
lecture: 2026-12-09
anchor: joint-densities
sections: 6.1
why: It describes two continuous quantities together, like height and weight, so you can find probabilities that involve both. Integrating out one variable gives the other's density, and it's how [[independent-random-variables|independence]] and [[covariance|covariance]] are defined for continuous variables.
---
A function $f(x, y) \\ge 0$ with total volume $1$ whose double integrals are probabilities for two continuous random variables together. For example, $f(x, y) = x + y$ on the unit square.
:::

:::term independent-random-variables
name: Independent random variables
lecture: 2026-12-09
anchor: independent-random-variables
sections: 6.2
why: Independence lets you multiply densities and add variances, which makes sums easy: [[convolution|convolutions]], [[moment-generating-function|moment generating functions]] that multiply, and the [[central-limit-theorem|central limit theorem]] all rely on it.
---
Random variables whose joint distribution is the product of their marginals at every point: $f(x, y) = f_X(x)\\,f_Y(y)$. For example, two separate dice, or $f(x, y) = 4xy = (2x)(2y)$ on the unit square.
:::

:::term convolution
name: Convolution
lecture: 2026-12-09
anchor: sums-of-independent-random-variables
sections: 6.3
why: It gives the distribution of a total, like the sum of two dice or two waiting times. Sums of independent normals stay normal and Poissons stay Poisson, and the [[moment-generating-function|moment generating function]] is often an easier route.
---
The distribution of a sum of independent random variables, found by adding up every way to reach each total: $P(S = s) = \\sum_x p_X(x)\\,p_Y(s - x)$. For example, two dice total $7$ with probability $\\tfrac16$.
:::

:::term covariance
name: Covariance
lecture: 2026-12-11
anchor: covariance
sections: 7.4
why: It measures whether two quantities move together, and it's the extra term in $\\operatorname{Var}(X + Y)$. Scaled to between $-1$ and $1$, it becomes the [[correlation|correlation]]. A covariance of $0$ doesn't prove [[independent-random-variables|independence]].
---
$\\operatorname{Cov}(X, Y) = E[XY] - E[X]\\,E[Y]$: positive when $X$ and $Y$ tend to be above their means together. Independent variables have covariance $0$. For example, the first flip and the total heads in two flips have covariance $\\tfrac14$.
:::

:::term correlation
name: Correlation
lecture: 2026-12-11
anchor: the-variance-of-a-sum-and-correlation
sections: 7.4
why: It compares the strength of a straight-line trend in any units, which is why statistics reports it. It only sees straight-line trends: one variable can depend completely on another and still have correlation $0$.
---
$\\rho = \\dfrac{\\operatorname{Cov}(X, Y)}{\\sigma_X\\,\\sigma_Y}$, a number from $-1$ to $1$ measuring the straight-line trend between $X$ and $Y$, whatever their units. For example, $\\rho \\approx 0.707$ for the first flip and the total heads in two flips.
:::

:::term conditional-expectation
name: Conditional expectation
lecture: 2026-12-11
anchor: conditional-expectation
sections: 7.5
why: It splits a hard average into easy cases: $E[X] = \\sum_y E[X \\mid Y = y]\\,P(Y = y)$. It's how waiting times like the geometric's $\\tfrac1p$ are found, and it's the best prediction of $X$ once $Y$ is known.
---
$E[X \\mid Y = y]$, the average of $X$ once you know $Y = y$. Averaging over $Y$ gives back $E[X]$. For example, roll a die and flip that many coins: $E[\\text{heads} \\mid \\text{die} = 4] = 2$, and overall $1.75$.
:::

:::term moment-generating-function
name: Moment generating function
lecture: 2026-12-11
anchor: moment-generating-functions
sections: 7.7
why: It turns sums of independent variables into products, which is how you show that sums of Poissons are Poisson and sums of normals are normal. Its derivatives at $0$ give $E[X]$, $E[X^2]$, and so on, and it's the main tool in proving the [[central-limit-theorem|central limit theorem]].
---
$M(t) = E[e^{tX}]$. Its $n$th derivative at $t = 0$ is $E[X^n]$, and for independent sums the $M$'s multiply. For example, a Poisson with rate $\\lambda$ has $M(t) = e^{\\lambda(e^t - 1)}$.
:::

:::term law-of-large-numbers
name: Law of large numbers
lecture: 2026-12-14
anchor: the-law-of-large-numbers
sections: 8.2
why: It's why the [[expected-value|expected value]] is the long-run average, and why insurers and casinos can predict their totals. It says the average settles down, not that the count catches up: past flips don't change the next one.
---
The average of $n$ independent repetitions gets as close to the mean $\\mu$ as you like, with probability near $1$, as $n$ grows. For example, the fraction of heads in $10{,}000$ flips is within $0.05$ of $0.5$ with probability at least $99\\%$.
:::

:::term central-limit-theorem
name: Central limit theorem
lecture: 2026-12-14
anchor: the-central-limit-theorem
sections: 8.3
why: It's why the [[normal-distribution|normal]] appears everywhere, and why probabilities about sums and averages can use the $\\Phi$ table even when the pieces aren't normal. It also explains the normal approximation to the [[binomial-distribution|binomial]].
---
Sums and averages of many independent, identically distributed random variables are approximately normal, whatever each one looks like: $\\bar X_n \\approx N\\!\\left(\\mu, \\tfrac{\\sigma^2}{n}\\right)$. For example, the average lifetime of $100$ bulbs.
:::

:::term permutation
name: Permutation
lecture: 2026-11-20
anchor: permutations-arranging-in-order
sections: 1.3
why: It counts orderings: rankings, codes with no repeated digit, seating plans. Dividing out repeated letters counts the words you can spell, and dividing out the order of chosen items gives [[combination|combinations]].
---
An arrangement in order. $n$ different things can be arranged in $n!$ ways. For example, $5$ books on a shelf have $5! = 120$ orders.
:::

:::term combination
name: Combination
lecture: 2026-11-20
anchor: combinations-choosing-without-order
sections: 1.4
why: It counts choices where order doesn't matter, the core of most probability counting: committees, card hands, which tries succeed in the [[binomial-distribution|binomial]], and the [[hypergeometric-distribution|hypergeometric]] formula.
---
A choice where order doesn't matter. There are $\\binom nk = \\tfrac{n!}{k!\\,(n - k)!}$ ways to choose $k$ things from $n$. For example, $\\binom83 = 56$ committees of $3$ from $8$ people.
:::

:::term multinomial-coefficient
name: Multinomial coefficient
lecture: 2026-11-20
anchor: splitting-into-groups-multinomial-coefficients
sections: 1.5
why: It counts ways to split things into several labeled groups at once, like teams, or the arrangements of letters with repeats. With two groups it's the ordinary [[combination|combination]] $\\binom nk$.
---
$\\tfrac{n!}{n_1!\\,n_2! \\cdots n_r!}$, the number of ways to split $n$ things into labeled groups of sizes $n_1, \\ldots, n_r$. For example, $10$ students into teams of $5$, $3$, and $2$: $2520$ ways.
:::
`,r=`progress`;function i(e,t){return e===t?r:`${r}-${e}`}function a(){return{solved:{},checkCounts:{},tests:{}}}var o=e=>typeof e==`object`&&!!e&&!Array.isArray(e),s=e=>Number.isInteger(e)&&e>=0;function c(e,t=r){let n;try{n=e.getItem(t)}catch{return a()}if(!n)return a();let i;try{i=JSON.parse(n)}catch{return a()}let c=a();if(!o(i))return c;if(o(i.solved))for(let[e,t]of Object.entries(i.solved))Array.isArray(t)&&(c.solved[e]=[...new Set(t.filter(s))].sort((e,t)=>e-t));if(o(i.checkCounts))for(let[e,t]of Object.entries(i.checkCounts))s(t)&&(c.checkCounts[e]=t);if(o(i.tests))for(let[e,t]of Object.entries(i.tests))o(t)&&typeof t.title==`string`&&s(t.best)&&s(t.possible)&&(c.tests[e]={title:t.title,best:t.best,possible:t.possible});return c}function l(e,t,n=r){try{e.setItem(n,JSON.stringify(t))}catch{}}function u(e,t=r){try{e.removeItem(t)}catch{}}function d(e,t,n){e.checkCounts[t]=n}function f(e,t,n){let r=new Set(e.solved[t]??[]);r.add(n),e.solved[t]=[...r].sort((e,t)=>e-t)}function p(e,t,n,r,i){let a=e.tests[t];e.tests[t]={title:n,possible:i,best:a?Math.max(a.best,r):r}}function m(e,t){let n=e.checkCounts[t]??null,r=(e.solved[t]??[]).filter(e=>n===null||e<n).length;return{solved:r,total:n,done:n!==null&&n>0&&r>=n}}var h=(e,t)=>m(e,t).done;function g({progress:e,writtenLectures:t}){let n=t.filter(t=>h(e,t)).length,r=t.reduce((t,n)=>t+m(e,n).solved,0);return{lecturesDone:n,lecturesWritten:t.length,checksSolved:r,fractionDone:t.length?n/t.length:0}}function _({progress:e,exams:t}){return t.filter(e=>e.lectureDates.length).map(t=>({name:t.name,done:t.lectureDates.filter(t=>h(e,t)).length,total:t.lectureDates.length}))}function v(e){let{lecturesDone:t,lecturesWritten:n,checksSolved:r,fractionDone:i}=g(e),a=Object.values(e.progress.tests),o=Math.max(0,...a.map(e=>e.possible?e.best/e.possible:0)),s=(e,t,n,r,i)=>({id:e,icon:t,title:n,howTo:r,earned:i}),c=[s(`first-check`,`✏️`,`First step`,`Solve any check question.`,r>=1),s(`ten-checks`,`🔟`,`Ten checks`,`Solve 10 check questions.`,r>=10),s(`fifty-checks`,`🧠`,`Fifty checks`,`Solve 50 check questions.`,r>=50),s(`first-lecture`,`✅`,`First lecture done`,`Solve every check in one lecture.`,t>=1),s(`five-lectures`,`📚`,`Five lectures done`,`Finish 5 lectures.`,t>=5),s(`halfway`,`🌗`,`Halfway there`,`Finish half of the written lectures.`,n>0&&i>=.5),s(`whole-course`,`🏆`,`Whole course`,`Finish every written lecture.`,n>0&&t===n),s(`test-taker`,`📝`,`Test taker`,`Submit any practice test.`,a.length>0),s(`eighty-club`,`🎯`,`80% club`,`Score 80% or more on a practice test.`,o>=.8),s(`perfect`,`💯`,`Perfect score`,`Get every point on a practice test.`,o>=1)];for(let t of _(e))c.push(s(`ready-${t.name.toLowerCase().replace(/\W+/g,`-`)}`,`🎓`,`Ready for ${t.name}`,`Finish all ${t.total} written lectures on ${t.name}.`,t.done===t.total));return c}function ee(e,t){let n=new Set(e.filter(e=>e.earned).map(e=>e.id));return t.filter(e=>e.earned&&!n.has(e.id))}var y=70,te=4,ne=[`var(--accent)`,`var(--right)`,`var(--figure-pink)`,`#f5b400`,`#ff8a3d`],re;function ie(e){let t=document.querySelector(`.celebration`);t||(t=document.createElement(`div`),t.className=`celebration`,t.setAttribute(`role`,`status`),t.setAttribute(`aria-live`,`polite`),document.body.append(t)),t.innerHTML=e.map(e=>`<p>${e}</p>`).join(``),t.classList.add(`shown`),window.clearTimeout(re),re=window.setTimeout(()=>t.classList.remove(`shown`),te*1e3)}function ae(){let e=document.createElement(`div`);e.className=`confetti`,e.setAttribute(`aria-hidden`,`true`);for(let t=0;t<y;t++){let n=document.createElement(`span`);n.style.left=`${Math.random()*100}%`,n.style.background=ne[t%ne.length],n.style.setProperty(`--drift`,`${(Math.random()-.5)*30}vw`),n.style.setProperty(`--spin`,`${(Math.random()-.5)*1080}deg`),n.style.animationDuration=`${1.6+Math.random()*1.4}s`,n.style.animationDelay=`${Math.random()*.3}s`,e.append(n)}document.body.append(e),window.setTimeout(()=>e.remove(),3500)}function oe(e){e.length&&(ie(e),window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||ae())}var se=[1,2,4,8,16],ce=`daily-review`;function le(e,t){return e===t?ce:`${ce}-${e}`}var ue=(e,t)=>`${e}#${t}`;function de(e){let[t,n]=e.split(`#`);return{lectureDate:t,index:Number(n)}}function fe(){return{cards:{},today:null}}function pe(e){let t=e=>String(e).padStart(2,`0`);return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function me(e,t){let[n,r,i]=e.split(`-`).map(Number);return pe(new Date(n,r-1,i+t))}function he(e){return Object.entries(e).flatMap(([e,t])=>t.map(t=>ue(e,t)))}function ge(e,t,n,r=5){let i=t.filter(t=>e.cards[t]&&e.cards[t].due<=n).sort((t,n)=>e.cards[t].box-e.cards[n].box||e.cards[t].due.localeCompare(e.cards[n].due)||t.localeCompare(n)),a=t.filter(t=>!e.cards[t]).sort((e,t)=>{let[n,r]=[de(e),de(t)];return n.lectureDate.localeCompare(r.lectureDate)||n.index-r.index});return[...i,...a].slice(0,r)}function _e(e,t,n){return e.today?.date!==n&&(e.today={date:n,keys:ge(e,t,n),done:[]}),e.today}function ve(e,t,n,r){let i=r?Math.min((e.cards[t]?.box??0)+1,se.length-1):0;e.cards[t]={box:i,due:me(n,se[i])},e.today?.date===n&&e.today.keys.includes(t)&&!e.today.done.includes(t)&&e.today.done.push(t)}var ye=e=>typeof e==`object`&&!!e&&!Array.isArray(e),be=e=>typeof e==`string`&&/^\d{4}-\d{2}-\d{2}$/.test(e),xe=e=>typeof e==`string`&&/^[\d-]+#\d+$/.test(e);function Se(e,t=ce){let n=fe(),r;try{r=JSON.parse(e.getItem(t)??`null`)}catch{return n}if(!ye(r))return n;if(ye(r.cards))for(let[e,t]of Object.entries(r.cards))xe(e)&&ye(t)&&Number.isInteger(t.box)&&t.box>=0&&t.box<se.length&&be(t.due)&&(n.cards[e]={box:t.box,due:t.due});let i=r.today;if(ye(i)&&be(i.date)&&Array.isArray(i.keys)&&Array.isArray(i.done)){let e=i.keys.filter(xe);n.today={date:i.date,keys:e,done:i.done.filter(t=>xe(t)&&e.includes(t))}}return n}function Ce(e,t,n=ce){try{e.setItem(n,JSON.stringify(t))}catch{}}var we=[`alpha`,`beta`,`gamma`,`delta`,`epsilon`,`zeta`,`eta`,`theta`,`iota`,`kappa`,`lambda`,`mu`,`nu`,`xi`,`pi`,`rho`,`sigma`,`tau`,`upsilon`,`phi`,`chi`,`psi`,`omega`],Te={"%":`percent`,times:`times`,nabla:`del`,partial:`partial`,infty:`infinity`,le:`is at most`,leq:`is at most`,ge:`is at least`,geq:`is at least`,ne:`is not equal to`,neq:`is not equal to`,approx:`is about`,to:`to`,rightarrow:`to`,pm:`plus or minus`,in:`in`,mid:`given`,perp:`is perpendicular to`,circ:`degrees`,ldots:`and so on`,dots:`and so on`,cdots:`and so on`,sin:`sine`,cos:`cosine`,tan:`tangent`,sec:`secant`,ln:`log`,log:`log`,exp:`e to the`,max:`max`,min:`min`,int:`the integral`,iint:`the double integral`,iiint:`the triple integral`,oint:`the integral around`,sum:`the sum`,lim:`the limit`,langle:`the vector`,rangle:``,lVert:`the length of`,rVert:``,Vert:``,checkmark:`check`,varepsilon:`epsilon`,varphi:`phi`,vartheta:`theta`,ell:`l`,mathbb:``},Ee=new Set([`left`,`right`,`big`,`Big`,`bigg`,`Bigg`,`displaystyle`,`textstyle`,`quad`,`qquad`,`limits`,`nolimits`,`,`,`;`,`:`,`!`,` `,`mathrm`,`mathbf`,`boldsymbol`,`mathit`,`mathcal`,`bf`]),De=new Set([`mathbf`,`mathrm`,`boldsymbol`,`mathit`,`mathcal`,`mathbb`,`vec`,`operatorname`,`text`,`textbf`,`textit`]);function Oe(e){let t=[];for(let n=0;n<e.length;n++){let r=e[n];if(r===`\\`){let r=/^[a-zA-Z]+/.exec(e.slice(n+1)),i=r?r[0]:e[n+1]??``;t.push({kind:`command`,name:i}),n+=i.length}else if(r===`{`)t.push({kind:`open`});else if(r===`}`)t.push({kind:`close`});else if(/[0-9]/.test(r)){let r=/^[0-9]+(\.[0-9]+)?/.exec(e.slice(n))[0];t.push({kind:`char`,value:r}),n+=r.length-1}else/\s/.test(r)||t.push({kind:`char`,value:r})}return t}var ke=new Set([`mathbf`,`boldsymbol`,`vec`,`overrightarrow`,`nabla`,`rangle`]),Ae=class{tokens;position=0;vectorish=!1;constructor(e){this.tokens=e}sequence(){let e=[];for(;this.position<this.tokens.length&&this.tokens[this.position].kind!==`close`;)e.push(...this.item(e));return e}argument(){let e=this.tokens[this.position];if(!e)return[];if(e.kind===`open`){this.position++;let e=this.sequence();return this.position++,e}return this.item([])}rawArgument(){if(this.tokens[this.position]?.kind!==`open`)return this.argument().join(` `);this.position++;let e=``,t=0;for(;this.position<this.tokens.length;){let n=this.tokens[this.position++];if(n.kind===`close`&&t===0)break;n.kind===`open`&&t++,n.kind===`close`&&t--,n.kind===`char`&&(e+=n.value),n.kind===`command`&&(e+=` ${n.name} `)}return e.trim()}peek(){return this.tokens[this.position]}limits(){let e=``,t=``;for(let n=0;n<2;n++){let n=this.peek();n?.kind===`char`&&n.value===`_`?(this.position++,e=this.argument().join(` `)):n?.kind===`char`&&n.value===`^`&&(this.position++,t=this.argument().join(` `))}return{lower:e,upper:t}}power(){let e=this.argument(),t=e.join(` `);return t===`2`?[`squared`]:t===`3`?[`cubed`]:t===`degrees`?[`degrees`]:t===`prime`?[`prime`]:[`to the`,...e]}item(e){let t=this.tokens[this.position++],n=this.vectorish,r=this.say(t,e),i=t.kind===`close`||t.kind===`char`&&[`_`,`^`,`'`].includes(t.value);return this.vectorish=t.kind===`command`&&ke.has(t.name)?!0:i?n:!1,r}say(e,t){switch(e.kind){case`open`:{let e=this.sequence();return this.position++,e}case`close`:return[];case`char`:return this.char(e.value,t);case`command`:return this.command(e.name,t)}}char(e,t){switch(e){case`^`:return this.power();case`_`:return[`sub`,...this.argument()];case`+`:return[`plus`];case`-`:{let e=t.at(-1)??``;return[!e||/(^|\s)(equals|plus|minus|times|over|of|the vector|to the|is at most|is at least|is about|is less than|is greater than|is not equal to|from|to|,)$|,$/.test(e)?`negative`:`minus`]}case`=`:return[`equals`];case`<`:return[`is less than`];case`>`:return[`is greater than`];case`/`:return[`over`];case`'`:return[`prime`];case`,`:return[`,`];case`|`:case`&`:return[];case`(`:{let e=t.at(-1)??``;return/^[a-zA-Z]$|^(prime|sine|cosine|tangent|log)$/.test(e)?[`of`]:/^[0-9.]+$/.test(e)?[`times`]:[]}case`)`:case`[`:case`]`:return[];case`!`:return[`factorial`];default:return[e]}}command(e,t=[]){if(e===`frac`||e===`dfrac`||e===`tfrac`){let e=this.argument(),t=this.argument(),n=e=>e.length===1;return n(e)&&n(t)?[...e,`over`,...t]:[...e,`, over`,...t,`,`]}if(e===`sqrt`){let e=``;if(this.peek()?.kind===`char`&&this.peek().value===`[`){for(this.position++;this.position<this.tokens.length&&(this.peek()?.kind!==`char`||this.peek().value!==`]`);)e+=this.item([]).join(` `);this.position++}return[e?`the ${e}th root of`:`the square root of`,...this.argument(),`,`]}if(e===`int`||e===`iint`||e===`iiint`||e===`oint`||e===`sum`){let{lower:t,upper:n}=this.limits(),r=t&&n?[`from`,t,`to`,n]:t?[e===`oint`?``:`over`,t]:[];return[Te[e],...r.filter(Boolean),`of`]}if(e===`lim`){let{lower:e}=this.limits();return e?[`the limit as`,e.replace(/\bto\b/,`approaches`),`of`]:[`the limit of`]}if(e===`begin`){let e=this.rawArgument();return/matrix/.test(e)?[`the determinant with rows`,`,`]:[]}if(e===`end`)return this.rawArgument(),[`,`];if(e===`{`)return[`the set`];if(e===`}`||e===`\\`)return[`,`];if(e===`text`||e===`textbf`||e===`textit`||e===`operatorname`)return[this.rawArgument()];if(e===`overrightarrow`||e===`vec`)return[`vector`,...this.argument()];if(e===`hat`)return[...this.argument(),`hat`];if(e===`bar`||e===`overline`)return[...this.argument(),`bar`];if(De.has(e))return this.argument();if(e===`cdot`){let e=this.peek(),t=e?.kind===`command`&&ke.has(e.name);return[this.vectorish||t?`dot`:`times`]}return e===`times`&&t.at(-1)===`del`?[`cross`]:e in Te?Te[e]?[Te[e]]:[]:we.includes(e.toLowerCase())?[e.toLowerCase()]:Ee.has(e)?[]:[e]}};function je(e){return new Ae(Oe(e)).sequence().join(` `).replace(/\s+,/g,`,`).replace(/,(\s*,)+/g,`,`).replace(/\s+/g,` `).replace(/,\s*$/,``).trim()}var Me=`Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec`,Ne=`(?:${Me})\\s\\d{1,2}(?:\\s*(?:to|–|-)\\s*(?:(?:${Me})\\s)?\\d{1,2})?(?:\\s+lectures?)?`;function Pe(e){return e.replace(RegExp(`\\s*\\((?:\\s*${Ne}\\s*,?)+\\)`,`g`),``).replace(/[✓✔]/g,``).replace(/§\s?/g,`section `).replace(/→/g,` to `).replace(/[·•]/g,`,`).replace(/…/g,`.`).replace(/(\w)[–—](\w)/g,`$1 $2`).replace(/\s[–—]\s/g,`, `).replace(/\s*°/g,` degrees`).replace(/\s*%/g,` percent`).replace(/\bm\/s\b/g,`meters per second`).replace(/([a-z])\/([a-z])/gi,`$1 or $2`).replace(/\s=\s/g,` equals `).replace(/\s\+\s/g,` plus `).replace(/\s-(?=[a-z])/g,` `).replace(/\s+/g,` `).replace(/\(\s+/g,`(`).replace(/\s+([.,!?:;)])/g,`$1`).replace(/([.!?:])[.,]+/g,`$1`).replace(/,\./g,`.`).trim()}var Fe=/\b(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|kathy|ralph|grandma|grandpa|rocko|shelley|sandy|eddy|flo|reed)\b/i;function Ie(e){let t=e=>(/natural|enhanced|premium|neural/i.test(e.name)?8:0)+(/google us english|samantha|\bava\b|allison|\bzoe\b|aaron|\bnicky\b|\bjenny\b|\baria\b/i.test(e.name)?4:0)+(e.lang.replace(`_`,`-`)===`en-US`?2:0);return e.filter(e=>/^en/i.test(e.lang)&&!Fe.test(e.name)).sort((e,n)=>t(n)-t(e)||e.name.localeCompare(n.name))}function Le(e){return e.replace(/\s+/g,` `).split(/(?<=[.!?])\s+(?=[A-Z0-9"(])/).map(e=>e.trim()).filter(e=>/[a-zA-Z0-9]/.test(e))}function Re(e){let t=e.toLowerCase().replace(/[’]/g,`'`);return/\bnot (confus\w*|lost)\b/.test(t)?`fine`:/\b(confus\w*|lost|don'?t (get|understand)|explain|help|huh)\b/.test(t)?`confused`:/\b(repeat|again|say that|one more time)\b/.test(t)?`repeat`:/\b(stop|pause|quiet|enough)\b/.test(t)?`stop`:/\b(yes|yeah|yep|yup|sure|kind of|a little|a bit|sort of)\b/.test(t)?`confused`:/\b(no|nope|nah|not really|got it|makes sense|i get it|next|go on|continue|keep going|fine|good|ok(ay)?)\b/.test(t)?`fine`:null}var ze=`read-aloud-mic`,Be=`read-aloud-speed`,Ve=`read-aloud-voice`,He=()=>Ie(speechSynthesis.getVoices()),Ue=/\b(idea|theorem|example|recap)\b/;function We(){let e=window;return e.SpeechRecognition??e.webkitSpeechRecognition}var Ge=()=>`speechSynthesis`in window;function Ke(e){try{return localStorage.getItem(e)}catch{return null}}function qe(e,t){try{localStorage.setItem(e,t)}catch{}}function Je(e){let t=e.cloneNode(!0);return t.querySelectorAll(`details, .answer, .feedback, .hint, form, .why, .check-choices, svg, .lecture-progress, .star, .ask, .part-note, .surface-choices, .surface-tilt, .bounds-steps`).forEach(e=>e.remove()),t.querySelectorAll(`.katex`).forEach(e=>{let t=e.querySelector(`annotation[encoding="application/x-tex"]`)?.textContent??``,n=e.closest(`.katex-display`);(n??e).replaceWith(n?` ${je(t)}. `:` ${je(t)} `)}),t.querySelectorAll(`p, li, h2, h3, .label, .choice, figcaption, tr`).forEach(e=>e.append(`. `)),t.querySelectorAll(`th, td`).forEach(e=>e.append(`, `)),Pe(t.textContent??``)}var Ye=class{article;parts;index=0;queue=[];then=null;paused=!1;waiting=null;recognizer=null;retries=0;generation=0;current=null;bar;constructor(e){this.article=e,this.parts=[...e.querySelectorAll(`:scope > .block`)],this.bar=this.buildBar(),document.body.append(this.bar),document.body.classList.add(`reading-aloud`)}buildBar(){let e=document.createElement(`div`);e.className=`reader`,e.setAttribute(`role`,`region`),e.setAttribute(`aria-label`,`Read aloud`);let t=!!We(),n=Ke(Be)??`1`,r=t&&Ke(ze)===`on`;e.innerHTML=`
      <div class="reader-row">
        <button type="button" class="reader-pause">⏸ Pause</button>
        <button type="button" class="reader-stop">⏹ Stop</button>
        <label class="reader-voice">Voice <select></select></label>
        <label class="reader-speed">Speed
          <select>${[`0.75`,`1`,`1.25`,`1.5`].map(e=>`<option value="${e}"${e===n?` selected`:``}>${e}×</option>`).join(``)}</select>
        </label>
        ${t?`<label class="reader-mic"><input type="checkbox"${r?` checked`:``}> 🎤 Answer out loud</label>`:``}
      </div>
      <p class="reader-status" aria-live="polite"></p>
      <div class="reader-ask" hidden>
        <span class="reader-question"></span>
        <span class="reader-answers"></span>
      </div>
      ${t?`<p class="reader-privacy"${r?``:` hidden`}>To understand you, your browser sends what you say to its speech service (Google, in Chrome).</p>`:``}`,e.querySelector(`.reader-pause`).addEventListener(`click`,()=>this.togglePause()),e.querySelector(`.reader-stop`).addEventListener(`click`,()=>Ze()),e.querySelector(`.reader-speed select`).addEventListener(`change`,e=>{qe(Be,e.target.value)});let i=e.querySelector(`.reader-voice select`),a=()=>{let e=He(),t=Ke(Ve);i.innerHTML=e.map(e=>`<option value="${e.name.replace(/"/g,`&quot;`)}"${e.name===t?` selected`:``}>${e.name.replace(/</g,`&lt;`)}</option>`).join(``),i.closest(`label`).hidden=e.length<2};return a(),speechSynthesis.onvoiceschanged=a,i.addEventListener(`change`,()=>qe(Ve,i.value)),e.querySelector(`.reader-mic input`)?.addEventListener(`change`,t=>{let n=t.target.checked;qe(ze,n?`on`:`off`),e.querySelector(`.reader-privacy`).hidden=!n,n&&this.waiting?this.listen():n||this.recognizer?.abort()}),e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-reply]`);t&&this.answer(t.dataset.reply)}),e}status(e){this.bar.querySelector(`.reader-status`).textContent=e}ask(e,t){let n=this.bar.querySelector(`.reader-ask`);n.querySelector(`.reader-question`).textContent=e,n.querySelector(`.reader-answers`).innerHTML=t.map(([e,t])=>`<button type="button" data-reply="${e}">${t}</button>`).join(``),n.hidden=!1}clearAsk(){this.bar.querySelector(`.reader-ask`).hidden=!0,this.waiting=null,this.retries=0,this.recognizer?.abort()}highlight(e){this.article.querySelectorAll(`.reading-now`).forEach(e=>e.classList.remove(`reading-now`)),e&&(e.classList.add(`reading-now`),e.scrollIntoView({behavior:`smooth`,block:`start`}))}speak(e,t){this.queue=Le(e),this.then=t,this.paused=!1,this.bar.querySelector(`.reader-pause`).textContent=`⏸ Pause`,this.next()}next(){if(this.paused)return;let e=this.queue.shift();if(e===void 0){let e=this.then;this.then=null,e?.();return}let t=this.generation,n=new SpeechSynthesisUtterance(e);n.rate=Number(this.bar.querySelector(`.reader-speed select`).value),n.lang=`en-US`;let r=this.bar.querySelector(`.reader-voice select`).value,i=He().find(e=>e.name===r)??He()[0];i&&(n.voice=i,n.lang=i.lang),n.onend=()=>{t===this.generation&&this.next()},n.onerror=n.onend,this.current=e,speechSynthesis.speak(n)}togglePause(){let e=this.bar.querySelector(`.reader-pause`);this.paused?(this.paused=!1,e.textContent=`⏸ Pause`,this.current&&this.queue.unshift(this.current),this.next()):(this.paused=!0,e.textContent=`▶ Resume`,this.generation++,speechSynthesis.cancel())}start(){this.readPart()}readPart(){let e=this.parts[this.index];if(!e){this.highlight(null),this.status(`Finished reading this lecture.`),this.speak(`That's the end of this lecture.`,()=>Ze());return}this.clearAsk(),this.highlight(e);let t=e.querySelector(`h2, .label`)?.textContent?.trim()??``;this.status(`Reading part ${this.index+1} of ${this.parts.length}${t?`: ${t}`:``}`),this.speak(Je(e),()=>this.afterPart(e))}afterPart(e){e.classList.contains(`check`)?(this.waiting=`try-check`,this.ask(`Try this check question, then go on.`,[[`fine`,`Go on`]]),this.speak(`Try this question on screen. When you're ready, tap Go on, or say next.`,()=>this.listen())):Ue.test(e.className)&&e.querySelector(`details.deeper`)?(this.waiting=`check-in`,this.askConfused(`Are you confused?`)):(this.index++,this.readPart())}askConfused(e){this.ask(e,[[`confused`,`Yes, I'm confused`],[`fine`,`No, go on`],[`repeat`,`Repeat`]]),this.speak(`${e} Say yes or no.`,()=>this.listen())}readDeepers(){let e=[...this.parts[this.index].querySelectorAll(`details.deeper`)],t=n=>{let r=e[n];if(!r){this.waiting=`still-confused`,this.askConfused(`Are you still confused?`);return}r.open=!0,this.highlight(r);let i=r.querySelector(`summary`)?.textContent?.trim()??`Go deeper`;this.status(`Reading step by step: ${i.replace(/^Go deeper:?\s*/,``)}`);let a=r.cloneNode(!0);a.querySelector(`summary`)?.remove(),this.speak(`${i}. ${Je(a)}`,()=>t(n+1))};this.clearAsk(),this.speak(`Here it is, step by step.`,()=>t(0))}answer(e){let t=this.waiting;t&&(this.clearAsk(),e===`stop`?Ze():e===`repeat`?this.readPart():e===`confused`&&t===`check-in`?this.readDeepers():e===`confused`&&t===`still-confused`?this.speak(`That's okay. Read the steps on screen at your own pace, and try the check question that comes next. Moving on.`,()=>this.goOn()):this.goOn())}goOn(){this.index++,this.readPart()}listen(){let e=We(),t=this.bar.querySelector(`.reader-mic input`)?.checked;if(!e||!t||!this.waiting)return;let n=new e;this.recognizer=n,n.lang=`en-US`,n.interimResults=!1,n.maxAlternatives=3;let r=this.waiting===`try-check`?`say next`:`say yes or no`;this.status(`🎤 Listening… ${r}.`),n.onresult=e=>{let t=[...Array.from(e.results[0])].map(e=>e.transcript),n=t.map(Re).find(e=>e!==null)??null;n?(this.status(`Heard "${t[0]}".`),this.answer(this.waiting===`try-check`&&n===`confused`?`fine`:n)):this.retries<2?(this.retries++,this.status(`Heard "${t[0]??``}", but didn't understand. Listening again… ${r}.`),window.setTimeout(()=>this.listen(),400)):this.status(`Heard "${t[0]??``}", but didn't understand. Tap an answer below.`)},n.onerror=()=>this.status(`Couldn't hear an answer. Tap one below.`),n.onend=()=>{this.recognizer===n&&(this.recognizer=null)};try{n.start()}catch{this.status(`The microphone isn't available. Tap an answer below.`)}}stop(){this.generation++,this.paused=!0,this.queue=[],this.then=null,speechSynthesis.cancel(),speechSynthesis.onvoiceschanged=null,this.recognizer?.abort(),this.highlight(null),this.bar.remove(),document.body.classList.remove(`reading-aloud`)}},Xe=null;function Ze(){Xe?.stop(),Xe=null}function Qe(e,t){if(!Ge())return;let n=document.createElement(`button`);n.type=`button`,n.className=`listen`,n.textContent=`🔊 Listen`,n.addEventListener(`click`,()=>{Ze(),Xe=new Ye(t),Xe.start()}),e.querySelector(`h1`)?.after(n)}function $e(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var et=$e();function tt(e){et=e}var nt={exec:()=>null};function rt(e){let t=[];return n=>{let r=Math.max(0,Math.min(3,n-1)),i=t[r];return i||(i=e(r),t[r]=i),i}}function b(e,t=``){let n=typeof e==`string`?e:e.source,r={replace:(e,t)=>{let i=typeof t==`string`?t:t.source;return i=i.replace(x.caret,`$1`),n=n.replace(e,i),r},getRegex:()=>new RegExp(n,t)};return r}var it=((e=``)=>{try{return!!RegExp(`(?<=1)(?<!1)`+e)}catch{return!1}})(),x={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,leadingSpaceTab:/^[ \t]+/,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] +\S/,listReplaceTask:/^\[[ xX]\] +/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,numericCharacterReference:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/g,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:e=>RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:rt(e=>RegExp(`^ {0,${e}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:rt(e=>RegExp(`^ {0,${e}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:rt(e=>RegExp(`^ {0,${e}}(?:\`\`\`|~~~)`)),headingBeginRegex:rt(e=>RegExp(`^ {0,${e}}#`)),htmlBeginRegex:rt(e=>RegExp(`^ {0,${e}}(?:</?(?:${yt})(?: +|$|/?>)|<(?:script|pre|style|textarea|!--))`,`i`)),blockquoteBeginRegex:rt(e=>RegExp(`^ {0,${e}}>`))},at=/^(?:[ \t]*(?:\n|$))+/,ot=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,st=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,ct=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,lt=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,ut=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,dt=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,ft=b(dt).replace(/bull/g,ut).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,``).getRegex(),pt=b(dt).replace(/bull/g,ut).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),mt=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,ht=/^[^\n]+/,gt=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/,_t=b(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace(`label`,gt).replace(`title`,/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),vt=b(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,ut).getRegex(),yt=`address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul`,bt=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,xt=b(`^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][a-z0-9-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))`,`i`).replace(`comment`,bt).replace(`tag`,yt).replace(`attribute`,/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),St=e=>b(mt).replace(`hr`,ct).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`|lheading`,``).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,e).replace(`html`,`</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)`).replace(`tag`,yt).getRegex(),Ct=St(/ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/),wt=St(/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/),Tt={blockquote:b(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace(`paragraph`,wt).getRegex(),code:ot,def:_t,fences:st,heading:lt,hr:ct,html:xt,lheading:ft,list:vt,newline:at,paragraph:Ct,table:nt,text:ht},Et=b(`^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)`).replace(`hr`,ct).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`blockquote`,` {0,3}>`).replace(`code`,`(?: {4}| {0,3}	)[^\\n]`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,` {0,3}(?:[*+-]|1[.)])[ \\t]`).replace(`html`,`</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)`).replace(`tag`,yt).getRegex(),Dt={...Tt,lheading:pt,table:Et,paragraph:b(mt).replace(`hr`,ct).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`|lheading`,``).replace(`table`,Et).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,` {0,3}(?:[*+-]|1[.)])[ \\t]+[^ \\t\\n]`).replace(`html`,`</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)`).replace(`tag`,yt).getRegex()},Ot={...Tt,html:b(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace(`comment`,bt).replace(/tag/g,`(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b`).getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:nt,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:b(mt).replace(`hr`,ct).replace(`heading`,` *#{1,6} *[^
]`).replace(`lheading`,ft).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`|fences`,``).replace(`|list`,``).replace(`|html`,``).replace(`|tag`,``).getRegex()},kt=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,At=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,jt=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,Mt=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,Nt=/[\p{P}\p{S}]/u,Pt=/[\s\p{P}\p{S}]/u,Ft=/[^\s\p{P}\p{S}]/u,It=b(/^((?![*_])punctSpace)/,`u`).replace(/punctSpace/g,Pt).getRegex(),Lt=/[\p{Pi}\p{Ps}"']/u,Rt=/(?!~)[\p{P}\p{S}]/u,zt=/(?!~)[\s\p{P}\p{S}]/u,Bt=/(?:[^\s\p{P}\p{S}]|~)/u,Vt=b(/link|precode-code|html/,`g`).replace(`link`,/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace(`precode-`,it?"(?<!`)()":"(^^|[^`])").replace(`code`,/(?<b>`+)[^`]+\k<b>(?!`)/).replace(`html`,/<(?! )[^<>]*?>/).getRegex(),Ht=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,Ut=b(Ht,`u`).replace(/punct/g,Nt).getRegex(),Wt=b(Ht,`u`).replace(/punct/g,Rt).getRegex(),Gt=b(/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,`u`).replace(/openQuote/g,Lt).replace(/punct/g,Nt).getRegex(),Kt=`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)`,qt=b(Kt,`gu`).replace(/notPunctSpace/g,Ft).replace(/punctSpace/g,Pt).replace(/punct/g,Nt).getRegex(),Jt=b(Kt,`gu`).replace(/notPunctSpace/g,Bt).replace(/punctSpace/g,zt).replace(/punct/g,Rt).getRegex(),Yt=b(`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,Ft).replace(/punctSpace/g,Pt).replace(/punct/g,Nt).getRegex(),Xt=b(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)`,`gu`).replace(/notPunctSpace/g,Ft).replace(/punctSpace/g,Pt).replace(/punct/g,Nt).getRegex(),Zt=b(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,Ft).replace(/punctSpace/g,Pt).replace(/punct/g,Nt).getRegex(),Qt=b(/^~~?(?:((?!~)punct)|[^\s~])/,`u`).replace(/punct/g,Nt).getRegex(),$t=b(`^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,Ft).replace(/punctSpace/g,Pt).replace(/punct/g,Nt).getRegex(),en=b(/\\(punct)/,`gu`).replace(/punct/g,Nt).getRegex(),tn=b(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace(`scheme`,/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace(`email`,/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),nn=b(bt).replace(`(?:-->|$)`,`-->`).getRegex(),rn=b(`^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>`).replace(`comment`,nn).replace(`attribute`,/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),an=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,on=b(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace(`brackets`,an).getRegex(),sn=b(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace(`label`,on).replace(`href`,/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]+|(?=\))/).replace(`title`,/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),cn=b(/^!?\[(label)\]\[(ref)\]/).replace(`label`,on).replace(`ref`,gt).getRegex(),ln=b(/^!?\[(ref)\](?:\[\])?/).replace(`ref`,gt).getRegex(),un=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,dn=b(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace(`brackets`,an).getRegex(),fn=b(`reflink|nolink(?!\\()`,`g`).replace(`reflink`,b(/^!?\[(label)\]\[(ref)\]/).replace(`label`,dn).replace(`ref`,un).getRegex()).replace(`nolink`,b(/^!?\[(ref)\](?:\[\])?/).replace(`ref`,un).getRegex()).getRegex(),pn=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,mn=b(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g,/[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),hn={_backpedal:nt,anyPunctuation:en,autolink:tn,blockSkip:Vt,br:jt,code:At,del:nt,delLDelim:nt,delRDelim:nt,emStrongLDelim:Ut,emStrongRDelimAst:qt,emStrongRDelimUnd:Xt,escape:kt,link:sn,nolink:ln,punctuation:It,reflink:cn,reflinkSearch:fn,tag:rn,text:Mt,url:nt},gn={...hn,emStrongLDelim:Gt,emStrongRDelimAst:Yt,emStrongRDelimUnd:Zt,link:b(/^!?\[(label)\]\((.*?)\)/).replace(`label`,on).getRegex(),reflink:b(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace(`label`,on).getRegex()},_n={...hn,emStrongRDelimAst:Jt,emStrongLDelim:Wt,delLDelim:Qt,delRDelim:$t,url:b(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace(`emailProtocol`,mn).replace(`protocol`,pn).replace(`email`,/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:b(/^(?:[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace(`protocol`,pn).replace(/emailProtocol/g,/(?:mailto|xmpp):/).getRegex()},vn={..._n,br:b(jt).replace(`{2,}`,`*`).getRegex(),text:b(_n.text).replace(`\\b_`,`\\b_| {2,}\\n`).replace(/\{2,\}/g,`*`).getRegex()},yn={normal:Tt,gfm:Dt,pedantic:Ot},bn={normal:hn,gfm:_n,breaks:vn,pedantic:gn},xn={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},Sn=e=>xn[e];function S(e,t){if(t){if(x.escapeTest.test(e))return e.replace(x.escapeReplace,Sn)}else if(x.escapeTestNoEncode.test(e))return e.replace(x.escapeReplaceNoEncode,Sn);return e}function Cn(e){return e.replace(x.numericCharacterReference,(e,t,n)=>{let r=t===void 0?Number.parseInt(n,16):Number.parseInt(t,10);return r===0||r>1114111||r>=55296&&r<=57343?`�`:String.fromCodePoint(r)})}function wn(e){try{e=encodeURI(e).replace(x.percentDecode,`%`)}catch{return null}return e}function Tn(e,t){let n=e.replace(x.findPipe,(e,t,n)=>{let r=!1,i=t;for(;--i>=0&&n[i]===`\\`;)r=!r;return r?`|`:` |`}).split(x.splitPipe),r=0;if(n[0].trim()||n.shift(),n.length>0&&!n.at(-1)?.trim()&&n.pop(),t){if(n.length>t)n.splice(t);else for(;n.length<t;)n.push(``)}for(;r<n.length;r++)n[r]=n[r].trim().replace(x.slashPipe,`|`);return n}function En(e,t,n){let r=e.length;if(r===0)return``;let i=0;for(;i<r;){let a=e.charAt(r-i-1);if(a===t&&!n)i++;else if(a!==t&&n)i++;else break}return e.slice(0,r-i)}function Dn(e){let t=e.split(`
`),n=t.length-1;for(;n>=0&&x.blankLine.test(t[n]);)n--;return t.length-n<=2?e:t.slice(0,n+1).join(`
`)}function On(e){return e.trim().toLowerCase().toUpperCase().toLowerCase()}function kn(e,t){if(e.indexOf(t[0])===-1&&e.indexOf(t[1])===-1)return-1;let n=0;for(let r=0;r<e.length;r++)if(e[r]===`\\`)r++;else if(e[r]===t[0])n++;else if(e[r]===t[1]&&(n--,n<0))return r;return n>0?-2:-1}function An(e,t=0){let n=t,r=``;for(let t of e)if(t===`	`){let e=4-n%4;r+=` `.repeat(e),n+=e}else r+=t,n++;return r}function jn(e,t,n,r,i){let a=t.href,o=t.title||null,s=e[1].replace(i.other.outputLinkReplace,`$1`),c=e[0].charAt(0)===`!`;r.state.inLink=!0;let l=r.state.linkEmitted,u=r.state.inRawBlock;r.state.linkEmitted=!1;let d=r.inlineTokens(s),f=r.state.linkEmitted;if(r.state.linkEmitted=l,r.state.inLink=!1,!c){if(f){r.state.inRawBlock=u;return}r.state.linkEmitted=!0}return{type:c?`image`:`link`,raw:n,href:a,title:o,text:s,tokens:d}}function Mn(e,t,n){let r=e.match(n.other.indentCodeCompensation);if(r===null)return t;let i=r[1];return t.split(`
`).map(e=>{let t=e.match(n.other.beginningSpace);if(t===null)return e;let[r]=t;return e.slice(Math.min(r.length,i.length))}).join(`
`)}function Nn(e,t,n,r){if(!t.includes(`<`))return!1;for(let i=0;i<t.length;i++){if(t[i]===`\\`){i++;continue}if(t[i]==="`"){let e=r.inline.code.exec(t.slice(i));if(e){i+=e[0].length-1;continue}}if(t[i]!==`<`)continue;let a=e.slice(n+i),o=r.inline.tag.exec(a)||r.inline.autolink.exec(a);if(o){if(o[0].length>t.length-i)return!0;i+=o[0].length-1}}return!1}var Pn=class{options;rules;lexer;constructor(e){this.options=e||et}space(e){let t=this.rules.block.newline.exec(e);if(t&&t[0].length>0)return{type:`space`,raw:t[0]}}code(e){let t=this.rules.block.code.exec(e);if(t){let e=this.options.pedantic?t[0]:Dn(t[0]);return{type:`code`,raw:e,codeBlockStyle:`indented`,text:e.replace(this.rules.other.codeRemoveIndent,``)}}}fences(e){let t=this.rules.block.fences.exec(e);if(t){let e=t[0],n=Mn(e,t[3]||``,this.rules);return{type:`code`,raw:e,lang:t[2]?t[2].trim().replace(this.rules.inline.anyPunctuation,`$1`):t[2],text:n}}}heading(e){let t=this.rules.block.heading.exec(e);if(t){let e=t[2].trim();if(this.rules.other.endingHash.test(e)){let t=En(e,`#`);(this.options.pedantic||!t||this.rules.other.endingSpaceTabChar.test(t))&&(e=t.trim())}return{type:`heading`,raw:En(t[0],`
`),depth:t[1].length,text:e,tokens:this.lexer.inline(e)}}}hr(e){let t=this.rules.block.hr.exec(e);if(t)return{type:`hr`,raw:En(t[0],`
`)}}blockquote(e){let t=this.rules.block.blockquote.exec(e);if(t){let e=En(t[0],`
`).split(`
`),n=``,r=``,i=[];for(;e.length>0;){let t=!1,a=[],o=0;for(;o<e.length;o++)if(this.rules.other.blockquoteStart.test(e[o]))a.push(e[o]),t=!0;else if(!t)a.push(e[o]);else break;e=e.slice(o);let s=a.join(`
`),c=s.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,``);n=n?`${n}
${s}`:s,r=r?`${r}
${c}`:c;let l=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(c,i,!0),this.lexer.state.top=l,e.length===0)break;let u=i.at(-1);if(u?.type===`code`)break;if(u?.type===`blockquote`){let t=u,a=e.join(`
`),o=t.raw+`
`+a.replace(this.rules.other.blockquoteSetextReplace2,``),s=this.blockquote(o);i[i.length-1]=s;let c=o.substring(s.raw.length).replace(/^\n/,``),l=c?c.split(`
`).length:0,d=l?e.slice(0,-l):e;d.length>0&&(n=`${n}
${d.join(`
`)}`),r=r.substring(0,r.length-t.text.length)+s.text;break}if(u?.type===`list`){let t=u,a=t.raw+`
`+e.join(`
`),o=this.list(a);i[i.length-1]=o,n=n.substring(0,n.length-u.raw.length)+o.raw,r=r.substring(0,r.length-t.raw.length)+o.raw,e=a.substring(i.at(-1).raw.length).split(`
`)}}return{type:`blockquote`,raw:n,tokens:i,text:r}}}list(e){let t=this.rules.block.list.exec(e);if(t){let n=t[1].trim(),r=n.length>1,i={type:`list`,raw:``,ordered:r,start:r?+n.slice(0,-1):``,loose:!1,items:[]};n=r?`\\d{1,9}\\${n.slice(-1)}`:`\\${n}`,this.options.pedantic&&(n=r?n:`[*+-]`);let a=this.rules.other.listItemRegex(n),o=!1;for(;e;){let n=!1,r=``,s=``;if(!(t=a.exec(e))||this.rules.block.hr.test(e))break;r=t[0],e=e.substring(r.length);let c=t[2].split(`
`,1)[0],l=t[1].length,u=this.options.pedantic?An(c,l):c.replace(this.rules.other.leadingSpaceTab,e=>An(e,l)),d=e.split(`
`,1)[0],f=!u.trim(),p=0;if(this.options.pedantic?(p=2,s=u.trimStart()):f?p=l+1:(p=u.search(this.rules.other.nonSpaceChar),p=p>4?1:p,s=u.slice(p),p+=l),f&&this.rules.other.blankLine.test(d)&&(r+=d+`
`,e=e.substring(d.length+1),n=!0),!n){let t=this.rules.other.nextBulletRegex(p),n=this.rules.other.hrRegex(p),i=this.rules.other.fencesBeginRegex(p),a=this.rules.other.headingBeginRegex(p),o=this.rules.other.htmlBeginRegex(p),c=this.rules.other.blockquoteBeginRegex(p);for(;e;){let l=e.split(`
`,1)[0],m;if(d=l,this.options.pedantic?(d=d.replace(this.rules.other.listReplaceNesting,`  `),m=d):m=d.replace(this.rules.other.leadingSpaceTab,e=>e.replace(this.rules.other.tabCharGlobal,`    `)),i.test(d)||a.test(d)||o.test(d)||c.test(d)||t.test(d)||n.test(d))break;if(m.search(this.rules.other.nonSpaceChar)>=p||!d.trim())s+=`
`+m.slice(p);else{if(f||u.replace(this.rules.other.tabCharGlobal,`    `).search(this.rules.other.nonSpaceChar)>=4||i.test(u)||a.test(u)||n.test(u))break;s+=`
`+d}f=!d.trim(),r+=l+`
`,e=e.substring(l.length+1),u=m.slice(p)}}i.loose||(o?i.loose=!0:this.rules.other.doubleBlankLine.test(r)&&(o=!0)),i.items.push({type:`list_item`,raw:r,task:!!this.options.gfm&&this.rules.other.listIsTask.test(s),loose:!1,text:s,tokens:[]}),i.raw+=r}let s=i.items.at(-1);if(s)s.raw=s.raw.trimEnd(),s.text=s.text.trimEnd();else return;i.raw=i.raw.trimEnd();for(let e of i.items)if(this.lexer.state.top=!1,e.tokens=this.lexer.blockTokens(e.text,[]),!i.loose){let t=e.tokens.filter(e=>e.type===`space`);i.loose=t.length>0&&t.some(e=>this.rules.other.anyLine.test(e.raw))}for(let e of i.items){let t=e.tokens[0];if(e.task&&(t?.type===`text`||t?.type===`paragraph`)){e.text=e.text.replace(this.rules.other.listReplaceTask,``),t.raw=t.raw.replace(this.rules.other.listReplaceTask,``),t.text=t.text.replace(this.rules.other.listReplaceTask,``);for(let e=this.lexer.inlineQueue.length-1;e>=0;e--)if(this.rules.other.listIsTask.test(this.lexer.inlineQueue[e].src)){this.lexer.inlineQueue[e].src=this.lexer.inlineQueue[e].src.replace(this.rules.other.listReplaceTask,``);break}let n=this.rules.other.listTaskCheckbox.exec(e.raw);if(n){let t={type:`checkbox`,raw:n[0]+` `,checked:n[0]!==`[ ]`};e.checked=t.checked,i.loose?e.tokens[0]&&[`paragraph`,`text`].includes(e.tokens[0].type)&&`tokens`in e.tokens[0]&&e.tokens[0].tokens?(e.tokens[0].raw=t.raw+e.tokens[0].raw,e.tokens[0].text=t.raw+e.tokens[0].text,e.tokens[0].tokens.unshift(t)):e.tokens.unshift({type:`paragraph`,raw:t.raw,text:t.raw,tokens:[t]}):e.tokens.unshift(t)}}else e.task&&=!1}if(i.loose)for(let e of i.items){e.loose=!0;for(let t of e.tokens)t.type===`text`&&(t.type=`paragraph`)}return i}}html(e){let t=this.rules.block.html.exec(e);if(t){let e=Dn(t[0]);return{type:`html`,block:!0,raw:e,pre:t[1]===`pre`||t[1]===`script`||t[1]===`style`,text:e}}}def(e){let t=this.rules.block.def.exec(e);if(t){if(!this.rules.other.startAngleBracket.test(t[2])&&kn(t[2],`()`)!==-1)return;let e=On(t[1]).replace(this.rules.other.multipleSpaceGlobal,` `),n=t[2]?t[2].replace(this.rules.other.hrefBrackets,`$1`).replace(this.rules.inline.anyPunctuation,`$1`):``,r=t[3]?t[3].substring(1,t[3].length-1).replace(this.rules.inline.anyPunctuation,`$1`):t[3];return{type:`def`,tag:e,raw:En(t[0],`
`),href:n,title:r}}}table(e){let t=this.rules.block.table.exec(e);if(!t||!this.rules.other.tableDelimiter.test(t[2]))return;let n=Tn(t[1]),r=t[2].replace(this.rules.other.tableAlignChars,``).split(`|`),i=t[3]?.trim()?t[3].replace(this.rules.other.tableRowBlankLine,``).split(`
`):[],a={type:`table`,raw:En(t[0],`
`),header:[],align:[],rows:[]};if(n.length===r.length){for(let e of r)this.rules.other.tableAlignRight.test(e)?a.align.push(`right`):this.rules.other.tableAlignCenter.test(e)?a.align.push(`center`):this.rules.other.tableAlignLeft.test(e)?a.align.push(`left`):a.align.push(null);for(let e=0;e<n.length;e++)a.header.push({text:n[e],tokens:this.lexer.inline(n[e]),header:!0,align:a.align[e]});for(let e of i)a.rows.push(Tn(e,a.header.length).map((e,t)=>({text:e,tokens:this.lexer.inline(e),header:!1,align:a.align[t]})));return a}}lheading(e){let t=this.rules.block.lheading.exec(e);if(t){let e=t[1].trim();return{type:`heading`,raw:En(t[0],`
`),depth:t[2].charAt(0)===`=`?1:2,text:e,tokens:this.lexer.inline(e)}}}paragraph(e){let t=this.rules.block.paragraph.exec(e);if(t){let e=t[1].charAt(t[1].length-1)===`
`?t[1].slice(0,-1):t[1];return{type:`paragraph`,raw:t[0],text:e,tokens:this.lexer.inline(e)}}}text(e){let t=this.rules.block.text.exec(e);if(t)return{type:`text`,raw:t[0],text:t[0],tokens:this.lexer.inline(t[0])}}escape(e){let t=this.rules.inline.escape.exec(e);if(t)return{type:`escape`,raw:t[0],text:t[1]}}tag(e){let t=this.rules.inline.tag.exec(e);if(t)return!this.lexer.state.inLink&&this.rules.other.startATag.test(t[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(t[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(t[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(t[0])&&(this.lexer.state.inRawBlock=!1),{type:`html`,raw:t[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:t[0]}}link(e){if(this.lexer.state.linkParenPossible===!1)return;let t=this.rules.inline.link.exec(e);if(t){let n=t[0].charAt(0)===`!`?2:1;if(!this.options.pedantic&&Nn(e,t[1],n,this.rules))return;let r=t[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(r)){if(!this.rules.other.endAngleBracket.test(r))return;let e=En(r.slice(0,-1),`\\`);if((r.length-e.length)%2==0)return}else{let e=kn(t[2],`()`);if(e===-2)return;if(e>-1){let n=(t[0].indexOf(`!`)===0?5:4)+t[1].length+e;t[2]=t[2].substring(0,e),t[0]=t[0].substring(0,n).trim(),t[3]=``}}let i=t[2],a=``;if(this.options.pedantic){let e=this.rules.other.pedanticHrefTitle.exec(i);e&&(i=e[1],a=e[3])}else a=t[3]?t[3].slice(1,-1):``;return i=i.trim(),this.rules.other.startAngleBracket.test(i)&&(i=this.options.pedantic&&!this.rules.other.endAngleBracket.test(r)?i.slice(1):i.slice(1,-1)),jn(t,{href:i&&i.replace(this.rules.inline.anyPunctuation,`$1`),title:a&&a.replace(this.rules.inline.anyPunctuation,`$1`)},t[0],this.lexer,this.rules)}}reflink(e,t){let n;if((n=this.rules.inline.reflink.exec(e))||(n=this.rules.inline.nolink.exec(e))){let r=n[0].charAt(0)===`!`?2:1;if(!this.options.pedantic&&Nn(e,n[1],r,this.rules))return;let i=t[On((n[2]||n[1]).replace(this.rules.other.multipleSpaceGlobal,` `))];if(!i){let e=n[0].charAt(0);return{type:`text`,raw:e,text:e}}return jn(n,i,n[0],this.lexer,this.rules)}}emStrong(e,t,n=``){let r=this.rules.inline.emStrongLDelim.exec(e);if(!(!r||!r[1]&&!r[2]&&!r[3]&&!r[4]||r[4]&&n.match(this.rules.other.unicodeAlphaNumeric))&&(!(r[1]||r[3])||!n||this.rules.inline.punctuation.exec(n))){let i=[...r[0]].length-1,a,o,s=i,c=0,l=r[0][0],u=n===l,d=l===`*`?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(d.lastIndex=0,t=t.slice(-1*e.length+i);(r=d.exec(t))!==null;){if(a=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!a)continue;if(o=[...a].length,r[3]||r[4]){s+=o;continue}if(r[5]||r[6]){if(i%3&&!((i+o)%3)){c+=o;continue}if(u)break}if(s-=o,s>0)continue;o=Math.min(o,o+s+c);let t=[...r[0]][0].length,n=e.slice(0,i+r.index+t+o);if(Math.min(i,o)%2){let e=n.slice(1,-1);return{type:`em`,raw:n,text:e,tokens:this.lexer.inlineTokens(e)}}let l=n.slice(2,-2);return{type:`strong`,raw:n,text:l,tokens:this.lexer.inlineTokens(l)}}}}codespan(e){let t=this.rules.inline.code.exec(e);if(t){let e=t[2].replace(this.rules.other.newLineCharGlobal,` `),n=this.rules.other.nonSpaceChar.test(e),r=this.rules.other.startingSpaceChar.test(e)&&this.rules.other.endingSpaceChar.test(e);return n&&r&&(e=e.substring(1,e.length-1)),{type:`codespan`,raw:t[0],text:e}}}br(e){let t=this.rules.inline.br.exec(e);if(t)return{type:`br`,raw:t[0]}}del(e,t,n=``){let r=this.rules.inline.delLDelim.exec(e);if(r&&(!r[1]||!n||this.rules.inline.punctuation.exec(n))){let n=[...r[0]].length-1,i,a,o=n,s=this.rules.inline.delRDelim;for(s.lastIndex=0,t=t.slice(-1*e.length+n);(r=s.exec(t))!==null;){if(i=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!i||(a=[...i].length,a!==n))continue;if(r[3]||r[4]){o+=a;continue}if(o-=a,o>0)continue;a=Math.min(a,a+o);let t=[...r[0]][0].length,s=e.slice(0,n+r.index+t+a),c=s.slice(n,-n);return{type:`del`,raw:s,text:c,tokens:this.lexer.inlineTokens(c)}}}}autolink(e){let t=this.rules.inline.autolink.exec(e);if(t){let e,n;return t[2]===`@`?(e=t[1],n=`mailto:`+e):(e=t[1],n=e),{type:`link`,raw:t[0],text:e,href:n,autolink:!0,tokens:[{type:`text`,raw:e,text:e}]}}}url(e){let t;if(t=this.rules.inline.url.exec(e)){let e,n;if(t[2]===`@`)e=t[0],n=`mailto:`+e;else{let r;do r=t[0],t[0]=this.rules.inline._backpedal.exec(t[0])?.[0]??``;while(r!==t[0]);e=t[0],n=t[1]===`www.`?`http://`+t[0]:t[0]}return{type:`link`,raw:t[0],text:e,href:n,autolink:!0,tokens:[{type:`text`,raw:e,text:e}]}}}inlineText(e){let t=this.rules.inline.text.exec(e);if(t){let e=this.lexer.state.inRawBlock;return{type:`text`,raw:t[0],text:e?t[0]:Cn(t[0]),escaped:e}}}},C=class e{tokens;options;state;inlineQueue;tokenizer;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||et,this.options.tokenizer=this.options.tokenizer||new Pn,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,linkParenPossible:!0,top:!0};let t={other:x,block:yn.normal,inline:bn.normal};this.options.pedantic?(t.block=yn.pedantic,t.inline=bn.pedantic):this.options.gfm&&(t.block=yn.gfm,t.inline=this.options.breaks?bn.breaks:bn.gfm),this.tokenizer.rules=t}static get rules(){return{block:yn,inline:bn}}static lex(t,n){return new e(n).lex(t)}static lexInline(t,n){return new e(n).inlineTokens(t)}lex(e){e=e.replace(x.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let e=0;e<this.inlineQueue.length;e++){let t=this.inlineQueue[e];this.inlineTokens(t.src,t.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,t=[],n=!1){this.tokenizer.lexer=this,this.options.pedantic&&(e=e.replace(x.tabCharGlobal,`    `).replace(x.spaceLine,``));let r=1/0;for(;e;){if(e.length<r)r=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}let i;if(this.options.extensions?.block?.some(n=>(i=n.call({lexer:this},e,t))?(e=e.substring(i.raw.length),t.push(i),!0):!1))continue;if(i=this.tokenizer.space(e)){e=e.substring(i.raw.length);let n=t.at(-1);i.raw.length===1&&n!==void 0?n.raw+=`
`:t.push(i);continue}if(i=this.tokenizer.code(e)){e=e.substring(i.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+i.raw,n.text+=`
`+i.text,this.inlineQueue.at(-1).src=n.text):t.push(i);continue}if((i=this.tokenizer.fences(e))||(i=this.tokenizer.heading(e))||(i=this.tokenizer.hr(e))||(i=this.tokenizer.blockquote(e))||(i=this.tokenizer.list(e))||(i=this.tokenizer.html(e))){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.def(e)){e=e.substring(i.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+i.raw,n.text+=`
`+i.raw,this.inlineQueue.at(-1).src=n.text):this.tokens.links[i.tag]||(this.tokens.links[i.tag]={href:i.href,title:i.title},t.push(i));continue}if((i=this.tokenizer.table(e))||(i=this.tokenizer.lheading(e))){e=e.substring(i.raw.length),t.push(i);continue}let a=e;if(this.options.extensions?.startBlock){let t=1/0,n=e.slice(1),r;this.options.extensions.startBlock.forEach(e=>{r=e.call({lexer:this},n),typeof r==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(a=e.substring(0,t+1))}if(this.state.top&&(i=this.tokenizer.paragraph(a))){let r=t.at(-1);n&&r?.type===`paragraph`?(r.raw+=(r.raw.endsWith(`
`)?``:`
`)+i.raw,r.text+=`
`+i.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=r.text):t.push(i),n=a.length!==e.length,e=e.substring(i.raw.length)}else if(i=this.tokenizer.text(e)){e=e.substring(i.raw.length);let n=t.at(-1);n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+i.raw,n.text+=`
`+i.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=n.text):t.push(i)}else if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return this.state.top=!0,t}inline(e,t=[]){return this.inlineQueue.push({src:e,tokens:t}),t}linkInText(e){if(!e.includes(`[`))return!1;let t=this.tokenizer.rules.inline.link;for(let n of e.matchAll(this.tokenizer.rules.inline.blockSkip))if(t.test(n[0])&&e.charAt(n.index-1)!==`!`)return!0;for(let t of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let e=t[0],n=e.lastIndexOf(`[`);if(e.charAt(0)!==`!`&&Object.hasOwn(this.tokens.links,On(e.slice(n+1,-1)))&&!(n>1&&this.linkInText(e.slice(1,n-1))))return!0}return!1}inlineTokens(e,t=[]){this.tokenizer.lexer=this;let n=this.state.linkParenPossible;this.state.linkParenPossible=n&&e.includes(`)`);try{return this.#e(e,t)}finally{this.state.linkParenPossible=n}}#e(e,t){let n=e;if(this.tokens.links&&e.includes(`[`)){let e=this.tokenizer.rules.inline.reflinkSearch,t=n=>{let r=n.lastIndexOf(`[`);if(!Object.hasOwn(this.tokens.links,On(n.slice(r+1,-1))))return n;if(r>1&&n.charAt(0)!==`!`){let i=n.slice(1,r-1);if(this.linkInText(i))return`[`+i.replace(e,t)+`][`+`a`.repeat(n.length-r-2)+`]`}return`[`+`a`.repeat(n.length-2)+`]`};n=n.replace(e,t)}n=n.replace(this.tokenizer.rules.inline.anyPunctuation,e=>`+`.repeat(e.length)),n=n.replace(this.tokenizer.rules.inline.blockSkip,(e,t,n)=>{let r=n?n.length:0;return e.slice(0,r)+`[`+`a`.repeat(e.length-r-2)+`]`}),n=this.options.hooks?.emStrongMask?.call({lexer:this},n)??n;let r=!1,i=``,a=1/0;for(;e;){if(e.length<a)a=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}r||(i=``),r=!1;let o;if(this.options.extensions?.inline?.some(n=>(o=n.call({lexer:this},e,t))?(e=e.substring(o.raw.length),t.push(o),!0):!1))continue;if((o=this.tokenizer.escape(e))||(o=this.tokenizer.tag(e))||(o=this.tokenizer.link(e))){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(o.raw.length);let n=t.at(-1);o.type===`text`&&n?.type===`text`?(n.raw+=o.raw,n.text+=o.text):t.push(o);continue}if((o=this.tokenizer.emStrong(e,n,i))||(o=this.tokenizer.codespan(e))||(o=this.tokenizer.br(e))||(o=this.tokenizer.del(e,n,i))||(o=this.tokenizer.autolink(e))||!this.state.inLink&&(o=this.tokenizer.url(e))){e=e.substring(o.raw.length),t.push(o);continue}let s=e;if(this.options.extensions?.startInline){let t=1/0,n=e.slice(1),r;this.options.extensions.startInline.forEach(e=>{r=e.call({lexer:this},n),typeof r==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(s=e.substring(0,t+1))}if(o=this.tokenizer.inlineText(s)){e=e.substring(o.raw.length),o.raw.slice(-1)!==`_`&&(i=o.raw.slice(-1)),r=!0;let n=t.at(-1);n?.type===`text`?(n.raw+=o.raw,n.text+=o.text):t.push(o)}else if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return t}infiniteLoopError(e){let t=`Infinite loop on byte: `+e;if(this.options.silent)console.error(t);else throw Error(t)}},Fn=class{options;parser;constructor(e){this.options=e||et}space(e){return``}code({text:e,lang:t,escaped:n}){let r=(t||``).match(x.notSpaceStart)?.[0],i=e?e.replace(x.endingNewline,``)+`
`:``;return r?`<pre><code class="language-`+S(r)+`">`+(n?i:S(i,!0))+`</code></pre>
`:`<pre><code>`+(n?i:S(i,!0))+`</code></pre>
`}blockquote({tokens:e}){return`<blockquote>
${this.parser.parse(e)}</blockquote>
`}html({text:e}){return e}def(e){return``}heading({tokens:e,depth:t}){return`<h${t}>${this.parser.parseInline(e)}</h${t}>
`}hr(e){return`<hr>
`}list(e){let t=e.ordered,n=e.start,r=``;for(let t=0;t<e.items.length;t++){let n=e.items[t];r+=this.listitem(n)}let i=t?`ol`:`ul`,a=t&&n!==1?` start="`+n+`"`:``;return`<`+i+a+`>
`+r+`</`+i+`>
`}listitem(e){return`<li>${this.parser.parse(e.tokens)}</li>
`}checkbox({checked:e}){return`<input `+(e?`checked="" `:``)+`disabled="" type="checkbox"> `}paragraph({tokens:e}){return`<p>${this.parser.parseInline(e)}</p>
`}table(e){let t=``,n=``;for(let t=0;t<e.header.length;t++)n+=this.tablecell(e.header[t]);t+=this.tablerow({text:n});let r=``;for(let t=0;t<e.rows.length;t++){let i=e.rows[t];n=``;for(let e=0;e<i.length;e++)n+=this.tablecell(i[e]);r+=this.tablerow({text:n})}return r&&=`<tbody>${r}</tbody>`,`<table>
<thead>
`+t+`</thead>
`+r+`</table>
`}tablerow({text:e}){return`<tr>
${e}</tr>
`}tablecell(e){let t=this.parser.parseInline(e.tokens),n=e.header?`th`:`td`;return(e.align?`<${n} align="${e.align}">`:`<${n}>`)+t+`</${n}>
`}strong({tokens:e}){return`<strong>${this.parser.parseInline(e)}</strong>`}em({tokens:e}){return`<em>${this.parser.parseInline(e)}</em>`}codespan({text:e}){return`<code>${S(e,!0)}</code>`}br(e){return`<br>`}del({tokens:e}){return`<del>${this.parser.parseInline(e)}</del>`}link({href:e,title:t,text:n,tokens:r,autolink:i}){let a=i?S(n,!0):this.parser.parseInline(r),o=wn(e);if(o===null)return a;e=S(o,i);let s=`<a href="`+e+`"`;return t&&(s+=` title="`+S(t)+`"`),s+=`>`+a+`</a>`,s}image({href:e,title:t,text:n,tokens:r}){r&&(n=this.parser.parseInline(r,this.parser.textRenderer));let i=wn(e);if(i===null)return S(n);e=i;let a=`<img src="${S(e)}" alt="${S(n)}"`;return t&&(a+=` title="${S(t)}"`),a+=`>`,a}text(e){return`tokens`in e&&e.tokens?this.parser.parseInline(e.tokens):`escaped`in e&&e.escaped?e.text:S(e.text)}},In=class{strong({text:e}){return e}em({text:e}){return e}codespan({text:e}){return e}del({text:e}){return e}html({text:e}){return e}text({text:e}){return e}link({text:e}){return``+e}image({text:e}){return``+e}br(){return``}checkbox({raw:e}){return e}},w=class e{options;renderer;textRenderer;constructor(e){this.options=e||et,this.options.renderer=this.options.renderer||new Fn,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new In}static parse(t,n){return new e(n).parse(t)}static parseInline(t,n){return new e(n).parseInline(t)}parse(e){this.renderer.parser=this;let t=``;for(let n=0;n<e.length;n++){let r=e[n];if(this.options.extensions?.renderers?.[r.type]){let e=r,n=this.options.extensions.renderers[e.type].call({parser:this},e);if(n!==!1||![`space`,`hr`,`heading`,`code`,`table`,`blockquote`,`list`,`checkbox`,`html`,`def`,`paragraph`,`text`].includes(e.type)){t+=n||``;continue}}let i=r;switch(i.type){case`space`:t+=this.renderer.space(i);break;case`hr`:t+=this.renderer.hr(i);break;case`heading`:t+=this.renderer.heading(i);break;case`code`:t+=this.renderer.code(i);break;case`table`:t+=this.renderer.table(i);break;case`blockquote`:t+=this.renderer.blockquote(i);break;case`list`:t+=this.renderer.list(i);break;case`checkbox`:t+=this.renderer.checkbox(i);break;case`html`:t+=this.renderer.html(i);break;case`def`:t+=this.renderer.def(i);break;case`paragraph`:t+=this.renderer.paragraph(i);break;case`text`:t+=this.renderer.text(i);break;default:{let e=`Token with "`+i.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return t}parseInline(e,t=this.renderer){this.renderer.parser=this;let n=``;for(let r=0;r<e.length;r++){let i=e[r];if(this.options.extensions?.renderers?.[i.type]){let e=this.options.extensions.renderers[i.type].call({parser:this},i);if(e!==!1||![`escape`,`html`,`link`,`image`,`checkbox`,`strong`,`em`,`codespan`,`br`,`del`,`text`].includes(i.type)){n+=e||``;continue}}let a=i;switch(a.type){case`escape`:n+=t.text(a);break;case`html`:n+=t.html(a);break;case`link`:n+=t.link(a);break;case`image`:n+=t.image(a);break;case`checkbox`:n+=t.checkbox(a);break;case`strong`:n+=t.strong(a);break;case`em`:n+=t.em(a);break;case`codespan`:n+=t.codespan(a);break;case`br`:n+=t.br(a);break;case`del`:n+=t.del(a);break;case`text`:n+=t.text(a);break;default:{let e=`Token with "`+a.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return n}},Ln=class{options;block;constructor(e){this.options=e||et}static passThroughHooks=new Set([`preprocess`,`postprocess`,`processAllTokens`,`emStrongMask`]);static passThroughHooksRespectAsync=new Set([`preprocess`,`postprocess`,`processAllTokens`]);preprocess(e){return e}postprocess(e){return e}processAllTokens(e){return e}emStrongMask(e){return e}provideLexer(e=this.block){return e?C.lex:C.lexInline}provideParser(e=this.block){return e?w.parse:w.parseInline}},Rn=new class{defaults=$e();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=w;Renderer=Fn;TextRenderer=In;Lexer=C;Tokenizer=Pn;Hooks=Ln;constructor(...e){this.use(...e)}walkTokens(e,t){let n=[];for(let r of e)switch(n=n.concat(t.call(this,r)),r.type){case`table`:{let e=r;for(let r of e.header)n=n.concat(this.walkTokens(r.tokens,t));for(let r of e.rows)for(let e of r)n=n.concat(this.walkTokens(e.tokens,t));break}case`list`:{let e=r;n=n.concat(this.walkTokens(e.items,t));break}default:{let e=r;this.defaults.extensions?.childTokens?.[e.type]?this.defaults.extensions.childTokens[e.type].forEach(r=>{let i=e[r].flat(1/0);n=n.concat(this.walkTokens(i,t))}):e.tokens&&(n=n.concat(this.walkTokens(e.tokens,t)))}}return n}use(...e){let t=this.defaults.extensions||{renderers:{},childTokens:{}};return e.forEach(e=>{let n={...e};if(n.async=this.defaults.async||n.async||!1,e.extensions&&(e.extensions.forEach(e=>{if(!e.name)throw Error(`extension name required`);if(`renderer`in e){let n=t.renderers[e.name];n?t.renderers[e.name]=function(...t){let r=e.renderer.apply(this,t);return r===!1&&(r=n.apply(this,t)),r}:t.renderers[e.name]=e.renderer}if(`tokenizer`in e){if(!e.level||e.level!==`block`&&e.level!==`inline`)throw Error(`extension level must be 'block' or 'inline'`);let n=t[e.level];n?n.unshift(e.tokenizer):t[e.level]=[e.tokenizer],e.start&&(e.level===`block`?t.startBlock?t.startBlock.push(e.start):t.startBlock=[e.start]:e.level===`inline`&&(t.startInline?t.startInline.push(e.start):t.startInline=[e.start]))}`childTokens`in e&&e.childTokens&&(t.childTokens[e.name]=e.childTokens)}),n.extensions=t),e.renderer){let t=this.defaults.renderer||new Fn(this.defaults);for(let n in e.renderer){if(!(n in t))throw Error(`renderer '${n}' does not exist`);if([`options`,`parser`].includes(n))continue;let r=n,i=e.renderer[r],a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n||``}}n.renderer=t}if(e.tokenizer){let t=this.defaults.tokenizer||new Pn(this.defaults);for(let n in e.tokenizer){if(!(n in t))throw Error(`tokenizer '${n}' does not exist`);if([`options`,`rules`,`lexer`].includes(n))continue;let r=n,i=e.tokenizer[r],a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n}}n.tokenizer=t}if(e.hooks){let t=this.defaults.hooks||new Ln;for(let n in e.hooks){if(!(n in t))throw Error(`hook '${n}' does not exist`);if([`options`,`block`].includes(n))continue;let r=n,i=e.hooks[r],a=t[r];t[r]=Ln.passThroughHooks.has(n)?e=>{if(this.defaults.async&&Ln.passThroughHooksRespectAsync.has(n))return(async()=>{let n=await i.call(t,e);return a.call(t,n)})();let r=i.call(t,e);return a.call(t,r)}:(...e)=>{if(this.defaults.async)return(async()=>{let n=await i.apply(t,e);return n===!1&&(n=await a.apply(t,e)),n})();let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n}}n.hooks=t}if(e.walkTokens){let t=this.defaults.walkTokens,r=e.walkTokens;n.walkTokens=function(e){let n=[];return n.push(r.call(this,e)),t&&(n=n.concat(t.call(this,e))),n}}this.defaults={...this.defaults,...n}}),this}setOptions(e){return this.defaults={...this.defaults,...e},this}lexer(e,t){return C.lex(e,t??this.defaults)}parser(e,t){return w.parse(e,t??this.defaults)}parseMarkdown(e){return(t,n)=>{let r={...n},i={...this.defaults,...r},a=this.onError(!!i.silent,!!i.async);if(this.defaults.async===!0&&r.async===!1)return a(Error(`marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise.`));if(typeof t>`u`||t===null)return a(Error(`marked(): input parameter is undefined or null`));if(typeof t!=`string`)return a(Error(`marked(): input parameter is of type `+Object.prototype.toString.call(t)+`, string expected`));if(i.hooks&&(i.hooks.options=i,i.hooks.block=e),i.async)return(async()=>{let n=i.hooks?await i.hooks.preprocess(t):t,r=await(i.hooks?await i.hooks.provideLexer(e):e?C.lex:C.lexInline)(n,i),a=i.hooks?await i.hooks.processAllTokens(r):r;i.walkTokens&&await Promise.all(this.walkTokens(a,i.walkTokens));let o=await(i.hooks?await i.hooks.provideParser(e):e?w.parse:w.parseInline)(a,i);return i.hooks?await i.hooks.postprocess(o):o})().catch(a);try{i.hooks&&(t=i.hooks.preprocess(t));let n=(i.hooks?i.hooks.provideLexer(e):e?C.lex:C.lexInline)(t,i);i.hooks&&(n=i.hooks.processAllTokens(n)),i.walkTokens&&this.walkTokens(n,i.walkTokens);let r=(i.hooks?i.hooks.provideParser(e):e?w.parse:w.parseInline)(n,i);return i.hooks&&(r=i.hooks.postprocess(r)),r}catch(e){return a(e)}}}onError(e,t){return n=>{if(n.message+=`
Please report this to https://github.com/markedjs/marked.`,e){let e=`<p>An error occurred:</p><pre>`+S(n.message+``,!0)+`</pre>`;return t?Promise.resolve(e):e}if(t)return Promise.reject(n);throw n}}};function T(e,t){return Rn.parse(e,t)}T.options=T.setOptions=function(e){return Rn.setOptions(e),T.defaults=Rn.defaults,tt(T.defaults),T},T.getDefaults=$e,T.defaults=et;function zn(...e){return Rn.use(...e),T.defaults=Rn.defaults,tt(T.defaults),T}T.use=zn,T.walkTokens=function(e,t){return Rn.walkTokens(e,t)},T.parseInline=Rn.parseInline,T.Parser=w,T.parser=w.parse,T.Renderer=Fn,T.TextRenderer=In,T.Lexer=C,T.lexer=C.lex,T.Tokenizer=Pn,T.Hooks=Ln,T.parse=T,T.options,T.setOptions,T.walkTokens,T.parseInline,w.parse,C.lex;var E=e=>e<0?`−${-e}`:String(e);function Bn(e,t){let n=t-e>7?2:1,r=[];for(let i=Math.ceil(e/n)*n;i<=t+1e-9;i+=n)r.push(Math.round(i*1e3)/1e3);return r}var Vn=(e,t=``)=>`<marker id="${e}"${t?` class="${t}"`:``} viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L6,3 L0,6 z"/></marker>`;function Hn(e,t){return`<path class="${t}" d="${e.map(([e,t],n)=>`${n?`L`:`M`}${e.toFixed(1)},${t.toFixed(1)}`).join(` `)}" fill="none"/>`}var Un=200,Wn=56,Gn=9,Kn=15;function qn(e,t,n,r,i){let a=Un/(2*i),o=(e,t)=>[n+(e+i)*a,r+(i-t)*a],[s,c]=o(0,0),l=n+Un,u=r+Un,d=[];if(e.field)for(let n=0;n<Gn;n++)for(let r=0;r<Gn;r++){let a=-i+(n+.5)*2*i/Gn,s=-i+(r+.5)*2*i/Gn,[c,l]=e.field(a,s),u=Math.hypot(c,l);if(!Number.isFinite(u)||u<1e-9)continue;let[f,p]=o(a,s),m=c/u*(Kn/2),h=-l/u*(Kn/2);d.push(`<line x1="${(f-m).toFixed(1)}" y1="${(p-h).toFixed(1)}" x2="${(f+m).toFixed(1)}" y2="${(p+h).toFixed(1)}" marker-end="url(#${t})"/>`)}let f=``;if(e.curve){let{at:n,from:r,to:i,directionAt:a=[]}=e.curve;f=Hn(Array.from({length:121},(e,t)=>o(...n(r+(i-r)*t/120))),`curve`),f+=a.map(e=>{let[r,i]=o(...n(e-.001)),[a,s]=o(...n(e+.001)),c=Math.hypot(a-r,s-i),[l,u]=[(a-r)/c*7,(s-i)/c*7],[d,f]=o(...n(e));return`<line class="curve-direction" x1="${(d-l).toFixed(1)}" y1="${(f-u).toFixed(1)}" x2="${(d+l).toFixed(1)}" y2="${(f+u).toFixed(1)}" marker-end="url(#${t}-accent)"/>`}).join(``)}let p=(e.vectors??[]).map(({at:e,v:n})=>{let[r,i]=o(...e),[a,s]=o(e[0]+n[0],e[1]+n[1]);return`<circle class="mark" cx="${r}" cy="${i}" r="3.5"/><line class="mark-arrow" x1="${r}" y1="${i}" x2="${a}" y2="${s}" marker-end="url(#${t})"/>`}).join(``),m=e.circle?`<circle class="accent" cx="${s}" cy="${c}" r="${e.circle*a}" fill="none"/>`:``,h=Bn(-i,i);return`<rect class="frame" x="${n}" y="${r}" width="${Un}" height="${Un}" fill="none"/>
    <line class="axis" x1="${n}" y1="${c}" x2="${l}" y2="${c}"/>
    <line class="axis" x1="${s}" y1="${r}" x2="${s}" y2="${u}"/>
    ${h.map(e=>{let[t]=o(e,0);return`<line class="tick" x1="${t}" y1="${u}" x2="${t}" y2="${u+4}"/><text class="tick-label" x="${t}" y="${u+22}" text-anchor="middle">${E(e)}</text>`}).join(``)}${h.map(e=>{let[,t]=o(0,e);return`<line class="tick" x1="${n-4}" y1="${t}" x2="${n}" y2="${t}"/><text class="tick-label" x="${n-7}" y="${t+5}" text-anchor="end">${E(e)}</text>`}).join(``)}
    <text class="axis-name" x="${l+6}" y="${c+5}">x</text>
    <text class="axis-name" x="${s}" y="${r-6}" text-anchor="middle">y</text>
    ${m}
    <g class="arrows">${d.join(``)}</g>
    ${f}
    ${p}
    <text class="panel-label" x="${n+Un/2}" y="${u+48}" text-anchor="middle">${e.label}</text>`}function D(e,t,n=2){let r=`arrowhead-${e}`,i=t.length===4?2:t.length,a=Math.ceil(t.length/i),o=34+i*Un+(i-1)*Wn+22,s=t.map((e,t)=>qn(e,r,34+t%i*256,22+Math.floor(t/i)*284,n)).join(``);return`<svg class="vector-field panels-${i}" viewBox="0 0 ${o} ${a*284+8}" role="img" aria-label="Figure: ${e}">
    <defs>${Vn(r)}${Vn(`${r}-accent`,`accent-head`)}</defs>
    ${s}
  </svg>`}var Jn=440,Yn=110,Xn=38;function Zn(e,[t,n]){let r=1e-5;return[(e(t+r,n)-e(t-r,n))/(2*r),(e(t,n+r)-e(t,n-r))/(2*r)]}function Qn(e,t){let[n,r]=e.x,[i,a]=e.y,o=Yn,s=Math.round(Yn*(a-i)/(r-n)),c=(r-n)/o,l=(a-i)/s,u=[];for(let r=0;r<o;r++)for(let a=0;a<s;a++){let o=[[n+r*c,i+a*l],[n+(r+1)*c,i+a*l],[n+(r+1)*c,i+(a+1)*l],[n+r*c,i+(a+1)*l]],s=o.map(([n,r])=>e.f(n,r)-t),d=[];for(let e=0;e<4;e++){let t=s[e],n=s[(e+1)%4];if(t<0!=n<0){let r=t/(t-n),[i,a]=o[e],[s,c]=o[(e+1)%4];d.push([i+r*(s-i),a+r*(c-a)])}}for(let e=0;e+1<d.length;e+=2)u.push([d[e],d[e+1]])}return u}function $n(e){let t=([e,t])=>`${Math.round(e*2)},${Math.round(t*2)}`,n=e.map((e,t)=>t),r=e=>n[e]===e?e:n[e]=r(n[e]),i=new Map;e.forEach(([e,a],o)=>{for(let s of[t(e),t(a)]){let e=i.get(s);e===void 0?i.set(s,o):n[r(o)]=r(e)}});let a=new Map;return e.forEach((e,t)=>{let n=r(t);a.set(n,[...a.get(n)??[],e])}),[...a.values()]}var er=e=>e.reduce((e,[t,n])=>e+Math.hypot(n[0]-t[0],n[1]-t[1]),0),tr=(e,t,n)=>e.x0<t.x1+n&&t.x0<e.x1+n&&e.y0<t.y1+n&&t.y0<e.y1+n,nr=([e,t],n)=>({x0:e-n,y0:t-n,x1:e+n,y1:t+n});function rr([e,t],[n,r],i){let a=Math.max(1,Math.ceil(Math.hypot(n-e,r-t)/6));return Array.from({length:a+1},(o,s)=>nr([e+(n-e)*s/a,t+(r-t)*s/a],i))}function ir(e,t,n,r,i,a=!1){let o=n.length*r*.62+4,s=i===`middle`?e-o/2:e-2,c=a?t-r*.6:t-r*.85;return{x0:s,y0:c,x1:s+o,y1:c+r*1.15}}var ar={mark:19,vector:21,axis:16,level:16};function or(e,t){let[n,r]=t.x,[i,a]=t.y,o=Jn*(a-i)/(r-n),s=([e,t])=>[(e-n)/(r-n)*Jn,(a-t)/(a-i)*o],c=`arrowhead-${e}`,l=[],u=t.marks.map(e=>{let[t,n]=s(e.at);l.push(nr([t,n],7));let r=``;if(e.arrow){let[i,a]=s(e.arrow.to);l.push(...rr([t,n],[i,a],6));let o=Math.hypot(i-t,a-n),[u,d]=[-(a-n)/o,(i-t)/o];(d>.01||Math.abs(d)<=.01&&u<0)&&([u,d]=[-u,-d]);let f=(t+i)/2+u*17,p=(n+a)/2+d*17+7,m=ir(f,p,e.arrow.label,ar.vector,`middle`);l.push({...m,y0:m.y0-8}),r=`<line class="mark-arrow" x1="${t}" y1="${n}" x2="${i}" y2="${a}" marker-end="url(#${c})"/>
          <text class="vector-label" x="${f.toFixed(1)}" y="${p.toFixed(1)}" text-anchor="middle">${e.arrow.label}</text>
          <line class="vector-label-arrow" x1="${(f-6).toFixed(1)}" y1="${(p-16).toFixed(1)}" x2="${(f+7).toFixed(1)}" y2="${(p-16).toFixed(1)}" marker-end="url(#${c})"/>`}let i=t-14,a=e.labelBelow?n+22:n-7;return l.push(ir(i,a,e.label,ar.mark,`start`)),`${r}<circle class="mark" cx="${t}" cy="${n}" r="4"/><text class="mark-label" x="${i}" y="${a}">${e.label}</text>`}).join(``),d=``;if(t.path){let e=t.path.points.map(s);e.slice(1).forEach((t,n)=>l.push(...rr(e[n],t,6)));let[n,r]=e[0],[i,a]=e.at(-1),[o,c]=e[Math.floor(e.length/2)],u=(e,t,n)=>(l.push(ir(e,t,n,ar.mark,`start`)),`<text class="mark-label" x="${e}" y="${t}">${n}</text>`),f=t.path.start?`<circle class="mark" cx="${n}" cy="${r}" r="4"/>${u(n-16,r+16,t.path.start)}`:``,p=t.path.end?`<circle class="mark" cx="${i}" cy="${a}" r="4"/>${u(i+6,a+16,t.path.end)}`:``,[m,h]=t.path.labelAt?s(t.path.labelAt):[o,c+18];d=`${Hn(e,`curve`)}${f}${p}${u(m,h,t.path.label)}`}let f=(t.gradients??[]).map(e=>{let[n,r]=Zn(t.f,e),i=Math.hypot(n,r),[a,o]=s(e),u=a+n/i*Xn,d=o-r/i*Xn;return l.push(nr([a,o],6),...rr([a,o],[u,d],6)),`<circle class="mark" cx="${a}" cy="${o}" r="3.5"/><line class="gradient-arrow" x1="${a}" y1="${o}" x2="${u.toFixed(1)}" y2="${d.toFixed(1)}" marker-end="url(#${c})"/>`}).join(``),[p,m]=s([0,0]),h=`axis-arrow-${e}`,g=``;n<0&&r>0&&(l.push({x0:p-4,y0:0,x1:p+4,y1:o},ir(p+9,18,`y`,ar.axis,`start`)),g+=`<line class="axis-zero" x1="${p}" y1="${o}" x2="${p}" y2="6" marker-end="url(#${h})"/>
      <text class="axis-name" x="${p+9}" y="18">y</text>`),i<0&&a>0&&(l.push({x0:0,y0:m-4,x1:Jn,y1:m+4},ir(426,m-9,`x`,ar.axis,`start`)),g+=`<line class="axis-zero" x1="0" y1="${m}" x2="434" y2="${m}" marker-end="url(#${h})"/>
      <text class="axis-name" x="426" y="${m-9}">x</text>`);let _=[],v=[],ee=[],y=[],te=e=>e.x0>3&&e.x1<437&&e.y0>3&&e.y1<o-3,ne=([e,t])=>Math.min(...y.map(([n,r])=>Math.hypot(n-e,r-t)),1e9),re=e=>t.labelNear?.[e]!==void 0,ie=[...t.levels].sort((e,t)=>Number(re(t))-Number(re(e))),ae=t.path?[s(t.path.points[0]),s(t.path.points.at(-1))]:[],oe=([e,t])=>ae.some(([n,r])=>Math.hypot(n-e,r-t)<90);for(let e of ie){let n=Qn(t,e).map(([e,t])=>[s(e),s(t)]);if(!n.length)continue;_.push(`<path class="level" d="${n.map(([[e,t],[n,r]])=>`M${e.toFixed(1)},${t.toFixed(1)}L${n.toFixed(1)},${r.toFixed(1)}`).join(``)}"/>`);let r=E(e),i=t.labelNear?.[e]?s(t.labelNear[e]):null,a=$n(n).filter(e=>er(e)>60),o=e=>i?Math.min(...e.map(([e,t])=>Math.hypot((e[0]+t[0])/2-i[0],(e[1]+t[1])/2-i[1]))):0;a.sort((e,t)=>o(e)-o(t)),a.forEach((e,t)=>{let n=e.map(([e,t])=>[(e[0]+t[0])/2,(e[1]+t[1])/2]).map(e=>({at:e,box:ir(e[0],e[1],r,ar.level,`middle`,!0)})).filter(({box:e})=>te(e)&&!l.some(t=>tr(e,t,2))).filter(({at:e})=>i&&t===0||!oe(e));if(!n.length)return;let a=i&&t===0?n.reduce((e,t)=>Math.hypot(e.at[0]-i[0],e.at[1]-i[1])<=Math.hypot(t.at[0]-i[0],t.at[1]-i[1])?e:t):n.reduce((e,t)=>ne(e.at)>=ne(t.at)?e:t);l.push(a.box),y.push(a.at);let[o,s]=a.at.map(e=>e.toFixed(1));v.push(`<text class="level-label" x="${o}" y="${s}" text-anchor="middle" dominant-baseline="central">${r}</text>`);let{x0:c,y0:u,x1:d,y1:f}=a.box;ee.push(`<rect x="${c.toFixed(1)}" y="${u.toFixed(1)}" width="${(d-c).toFixed(1)}" height="${(f-u).toFixed(1)}" rx="4"/>`)})}let se=Bn(n,r).map(e=>{let[t]=s([e,i]);return`<line class="tick" x1="${t}" y1="${o}" x2="${t}" y2="${o+5}"/><text class="tick-label" x="${t}" y="${o+22}" text-anchor="middle">${E(e)}</text>`}).join(``),ce=Bn(i,a).map(e=>{let[,t]=s([n,e]);return`<line class="tick" x1="-5" y1="${t}" x2="0" y2="${t}"/><text class="tick-label" x="-9" y="${t+4}" text-anchor="end">${E(e)}</text>`}).join(``),le=t.region?`<text class="region-label" x="0" y="-12">Region ${t.region} (the whole box): ${E(n)} ≤ x ≤ ${E(r)}, ${E(i)} ≤ y ≤ ${E(a)}</text>`:``,ue=t.region?34:12;return`<svg class="contour-map" viewBox="-40 -${ue} 490 ${o+ue+34}" role="img" aria-label="Contour map: ${e}">
    <defs>${Vn(c)}<marker id="${h}" class="axis-arrowhead" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L6,3 L0,6 z"/></marker>
      <mask id="cutouts-${e}" maskUnits="userSpaceOnUse" x="-40" y="-${ue}" width="490" height="${o+ue+30}">
        <rect x="-40" y="-${ue}" width="490" height="${o+ue+30}" fill="white"/>
        <g fill="black">${ee.join(``)}</g>
      </mask>
    </defs>
    <rect class="${t.region?`frame region-frame`:`frame`}" width="${Jn}" height="${o}" fill="none"/>
    ${g}
    <g mask="url(#cutouts-${e})">${_.join(``)}</g>
    ${d}
    ${f}
    ${v.join(``)}
    ${u}
    ${le}
    ${se}${ce}
  </svg>`}var sr=440;function O(e,t){let[n,r]=t.x,[i,a]=t.y,o=sr*(t.heightRatio??(a-i)/(r-n)),s=([e,t])=>[(e-n)/(r-n)*sr,(a-t)/(a-i)*o],[c,l]=t.axisNames??[`x`,`y`],u=`arrowhead-${e}`,d=`axis-arrow-${e}`,f=`region-clip-${e}`,p=e=>e.toFixed(1),m=(e,[t,n],r,i=`middle`)=>`<text class="${e}" x="${p(t)}" y="${p(n)}" text-anchor="${i}">${r}</text>`,h=`${t.boundary.map((e,t)=>`${t?`L`:`M`}${s(e).map(p).join(`,`)}`).join(` `)} Z`,g=t.grid?[...t.grid.x.map(e=>[s([e,i]),s([e,a])]),...t.grid.y.map(e=>[s([n,e]),s([r,e])])].map(([[e,t],[n,r]])=>`<line class="grid" x1="${p(e)}" y1="${p(t)}" x2="${p(n)}" y2="${p(r)}"/>`).join(``):``,[_,v]=s([0,0]),ee=``;n<=0&&r>=0&&(ee+=`<line class="axis-zero" x1="${p(_)}" y1="${p(o)}" x2="${p(_)}" y2="6" marker-end="url(#${d})"/>${m(`axis-name`,[_+9,18],l,`start`)}`),i<=0&&a>=0&&(ee+=`<line class="axis-zero" x1="0" y1="${p(v)}" x2="434" y2="${p(v)}" marker-end="url(#${d})"/>${m(`axis-name`,[426,v-9],c,`start`)}`);let y=(e,t,n)=>{let[[r,i],[a,o]]=[s(e),s(t)],c=n?m(`slice-label`,s(n.at),n.text,n.anchor):``;return`<line class="slice" x1="${p(r)}" y1="${p(i)}" x2="${p(a)}" y2="${p(o)}" marker-end="url(#${u})"/><circle class="slice-start" cx="${p(r)}" cy="${p(i)}" r="3.5"/>${c}`},te=[...(t.slices??[]).map(({fixed:e,value:t,from:n,to:r,label:i})=>e===`x`?y([t,n],[t,r],i):y([n,t],[r,t],i)),...(t.rays??[]).map(({from:e,to:t,label:n})=>y(e,t,n))].join(``),ne=(t.points??[]).map(({at:e,label:t,labelAt:n})=>{let[r,i]=s(e);return`<circle class="point" cx="${p(r)}" cy="${p(i)}" r="4"/>${m(`point-label`,s(n),t)}`}).join(``),re=(t.guides??[]).map(e=>Hn(e.map(s),`guide`)).join(``),ie=(t.edgeLabels??[]).map(({text:e,at:t,anchor:n})=>m(`edge-label`,s(t),e,n)).join(``),ae=t.name?m(`region-name`,s(t.name.at),t.name.text):``,oe=Bn(n,r).map(e=>{let[t]=s([e,i]);return`<line class="tick" x1="${p(t)}" y1="${p(o)}" x2="${p(t)}" y2="${p(o+5)}"/>${m(`tick-label`,[t,o+22],E(e))}`}).join(``),se=Bn(i,a).map(e=>{let[,t]=s([n,e]);return`<line class="tick" x1="-5" y1="${p(t)}" x2="0" y2="${p(t)}"/>${m(`tick-label`,[-9,t+4],E(e),`end`)}`}).join(``);return`<svg class="region-map" viewBox="-40 -12 490 ${p(o+46)}" role="img" aria-label="Region: ${e}">
    <defs>${Vn(u)}<marker id="${d}" class="axis-arrowhead" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L6,3 L0,6 z"/></marker>
      <clipPath id="${f}"><path d="${h}"/></clipPath>
    </defs>
    <path class="region" d="${h}"/>
    <g clip-path="url(#${f})">${g}</g>
    ${re}
    ${ee}
    ${te}
    ${ne}
    ${ie}
    ${ae}
    ${oe}${se}
  </svg>`}var cr=70,k=([e,t,n])=>[cr*(t-.55*e),-70*(n-.42*e)];function lr(e,t){let n=e=>e.toFixed(1),r=`arrowhead-${e}`,i=`axis-arrow-${e}`,a=(e,[t,r],i,a=`middle`)=>`<text class="${e}" x="${n(t)}" y="${n(r)}" text-anchor="${a}">${i}</text>`,o=(e,t,r,i)=>{let[[a,o],[s,c]]=[k(e),k(t)];return`<line class="${r}" x1="${n(a)}" y1="${n(o)}" x2="${n(s)}" y2="${n(c)}"${i?` marker-end="url(#${i})"`:``}/>`},{x:s,y:c,z:l}=t.axes,u={x:[s,0,0],y:[0,c,0],z:[0,0,l]},d=t.shadow?`<path class="region" d="${t.shadow.map((e,t)=>`${t?`L`:`M`}${k(e).map(n).join(`,`)}`).join(` `)} Z"/>`:``,f=[`x`,`y`,`z`].map(e=>{let[t,n]=k(u[e]),r=e===`x`?[t-8,n+16]:e===`y`?[t+6,n+18]:[t+9,n+12];return o([0,0,0],u[e],`axis-zero`,i)+a(`axis-name`,r,e,e===`x`?`end`:`start`)}).join(``),p=[...t.ticks.x.map(e=>{let[t,r]=k([e,0,0]);return`<line class="tick" x1="${n(t)}" y1="${n(r-4)}" x2="${n(t)}" y2="${n(r+4)}"/>${a(`tick-label`,[t-5,r-10],E(e),`end`)}`}),...t.ticks.y.map(e=>{let[t,r]=k([0,e,0]);return`<line class="tick" x1="${n(t)}" y1="${n(r)}" x2="${n(t)}" y2="${n(r+5)}"/>${a(`tick-label`,[t,r+20],E(e))}`}),...t.ticks.z.map(e=>{let[t,r]=k([0,0,e]);return`<line class="tick" x1="${n(t-5)}" y1="${n(r)}" x2="${n(t)}" y2="${n(r)}"/>${a(`tick-label`,[t-9,r+4],E(e),`end`)}`})].join(``),m=t.edges.map(e=>Hn(e.map(k),`solid-edge`)).join(``),h=(t.columns??[]).map(({from:e,to:t,label:i})=>{let[s,c]=k(e),l=i?a(`slice-label`,k(i.at),i.text,i.anchor):``;return`${o(e,t,`slice`,r)}<circle class="slice-start" cx="${n(s)}" cy="${n(c)}" r="3.5"/>${l}`}).join(``),g=(t.labels??[]).map(e=>a(e.className??`edge-label`,k(e.at),e.text,e.anchor)).join(``),_=[...Object.values(u),...t.edges.flat(),...(t.labels??[]).map(e=>e.at)].map(k),v=_.map(([e])=>e),ee=_.map(([,e])=>e),[y,te]=[Math.min(...v)-60,Math.min(...ee)-30],[ne,re]=[Math.max(...v)+120-y,Math.max(...ee)+40-te];return`<svg class="region-map" viewBox="${n(y)} ${n(te)} ${n(ne)} ${n(re)}" role="img" aria-label="Solid: ${e}">
    <defs>${Vn(r)}<marker id="${i}" class="axis-arrowhead" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L6,3 L0,6 z"/></marker></defs>
    ${d}
    ${f}
    ${p}
    ${m}
    ${h}
    ${g}
  </svg>`}var ur=(e,t,n,r=60)=>Array.from({length:r+1},(i,a)=>{let o=t+(n-t)*a/r;return[o,e(o)]}),dr=(e,t,n)=>({at:t=>[e*Math.cos(t),e*Math.sin(t)],from:t,to:n});function fr(e){let t=[[-e,e],[e,e],[e,-e],[-e,-e]];return e=>{let n=Math.min(Math.floor(e),3),r=e-n,[i,a]=t[n],[o,s]=t[(n+1)%4];return[i+r*(o-i),a+r*(s-a)]}}var pr={"rotation-vs-gradient":()=>D(`rotation-vs-gradient`,[{field:(e,t)=>[-t,e],label:`⟨−y, x⟩: Qx − Py = 2`},{field:(e,t)=>[e,-t],label:`⟨x, −y⟩: Qx − Py = 0`}]),swirl:()=>D(`swirl`,[{field:(e,t)=>[-t/(e*e+t*t),e/(e*e+t*t)],label:`⟨−y, x⟩ / (x² + y²)`,circle:1}]),"gradient-level-curves":()=>or(`gradient-level-curves`,{f:(e,t)=>e*e+2*t*t,x:[-2.5,2.5],y:[-2,2],levels:[1,2,4,6],marks:[],gradients:[[1,1],[-1.5,.5],[.6,-1.1],[1.9,.2],[-.7,-.5]]}),"level-curves-paraboloid":()=>or(`level-curves-paraboloid`,{f:(e,t)=>e*e+t*t,x:[-2.3,2.3],y:[-2.3,2.3],levels:[1,2,3,4],marks:[]}),"critical-points-cubic":()=>or(`critical-points-cubic`,{f:(e,t)=>e**3+t**3-3*e*t,x:[-1.5,2],y:[-1.5,2],levels:[-4,-2,-.9,-.5,0,1,2,4],marks:[{at:[0,0],label:`saddle`},{at:[1,1],label:`min`}]}),"lagrange-tangent":()=>or(`lagrange-tangent`,{f:(e,t)=>e+2*t,x:[-3,3],y:[-3,3],levels:[-5,-3,-1,1,3,5],marks:[{at:[1,2],label:`max`,labelBelow:!0},{at:[-1,-2],label:`min`}],path:{points:Array.from({length:121},(e,t)=>[Math.sqrt(5)*Math.cos(2*Math.PI*t/120),Math.sqrt(5)*Math.sin(2*Math.PI*t/120)]),label:`x² + y² = 5`,labelAt:[-2.9,2.55]},gradients:[[1,2]]}),"velocity-ellipse":()=>D(`velocity-ellipse`,[{curve:{at:e=>[1.6*Math.cos(e),.9*Math.sin(e)],from:0,to:2*Math.PI},vectors:[0,Math.PI/4,Math.PI/2,Math.PI,3*Math.PI/2].map(e=>({at:[1.6*Math.cos(e),.9*Math.sin(e)],v:[-.8*Math.sin(e),.45*Math.cos(e)]})),label:`r(t) and r′(t)`}]),"field-gallery":()=>D(`field-gallery`,[{field:(e,t)=>[e,t],label:`⟨x, y⟩: outward`},{field:(e,t)=>[-t,e],label:`⟨−y, x⟩: rotation`},{field:()=>[1,.5],label:`⟨1, 0.5⟩: constant`}]),"work-along-curve":()=>D(`work-along-curve`,[{field:(e,t)=>[-t,e],curve:dr(1,0,Math.PI),label:`F = ⟨−y, x⟩ and C`}],1.5),"conservative-picture":()=>D(`conservative-picture`,[{field:(e,t)=>[t,0],curve:{at:fr(1.1),from:0,to:4,directionAt:[.5,1.5,2.5,3.5]},label:`⟨y, 0⟩, clockwise loop`},{field:(e,t)=>[e,t],curve:{...dr(1.1,0,2*Math.PI),directionAt:[Math.PI/4,5*Math.PI/4]},label:`⟨x, y⟩, circle`}]),"riemann-grid":()=>O(`riemann-grid`,{x:[-.4,2.6],y:[-.4,2.6],boundary:[[0,0],[2,0],[2,2],[0,2]],grid:{x:[1],y:[1]},points:[[.5,.5],[1.5,.5],[.5,1.5],[1.5,1.5]].map(([e,t])=>({at:[e,t],label:`f = ${e+t*t}`,labelAt:[e,t-.2]})),name:{text:`R`,at:[1.85,1.75]}}),"fubini-slice":()=>O(`fubini-slice`,{x:[-.4,2.6],y:[-.6,5.6],axisNames:[`y`,`z`],heightRatio:.85,boundary:[[0,0],[2,0],...ur(e=>1+e*e,2,0)],edgeLabels:[{text:`z = f(1, y) = 1 + y²`,at:[.85,3.55],anchor:`middle`}],name:{text:`A(1)`,at:[1.1,.9]}}),"region-between-curves":()=>O(`region-between-curves`,{x:[-.15,1.3],y:[-.15,1.2],boundary:ur(e=>e*e,0,1),slices:[{fixed:`x`,value:.75,from:.5625,to:.75,label:{text:`y from x² to x`,at:[.8,.4],anchor:`start`}},{fixed:`y`,value:.45,from:.45,to:Math.sqrt(.45),label:{text:`x from y to √y`,at:[.4,.435],anchor:`end`}}],edgeLabels:[{text:`y = x`,at:[.86,1],anchor:`end`},{text:`y = x²`,at:[.66,.13],anchor:`start`}],name:{text:`D`,at:[.5,.33]}}),"switch-order-triangle":()=>O(`switch-order-triangle`,{x:[-.15,1.3],y:[-.15,1.25],boundary:[[0,0],[1,1],[0,1]],slices:[{fixed:`x`,value:.35,from:.35,to:1,label:{text:`y from x to 1`,at:[.4,.22],anchor:`start`}},{fixed:`y`,value:.7,from:0,to:.7,label:{text:`x from 0 to y`,at:[.76,.68],anchor:`start`}}],edgeLabels:[{text:`y = x`,at:[.85,.55],anchor:`start`},{text:`y = 1`,at:[.5,1.06],anchor:`middle`}],name:{text:`D`,at:[.17,.8]}}),"polar-piece":()=>{let e=(e,t,n)=>Array.from({length:41},(r,i)=>{let a=t+(n-t)*i/40;return[e*Math.cos(a),e*Math.sin(a)]}),t=e=>[[0,0],[1.85*Math.cos(e),1.85*Math.sin(e)]];return O(`polar-piece`,{x:[-.2,2],y:[-.2,1.9],boundary:[...e(1.2,.45,.85),...e(1.6,.85,.45)],guides:[t(.45),t(.85),e(1.2,.15,1.3),e(1.6,.15,1.3),e(.32,.45,.85)],edgeLabels:[{text:`Δr`,at:[1.33,.49],anchor:`middle`},{text:`r Δθ`,at:[.8,.6],anchor:`middle`},{text:`Δθ`,at:[.47,.33],anchor:`middle`}]})},"polar-circle-region":()=>{let e=Array.from({length:121},(e,t)=>[1+Math.cos(2*Math.PI*t/120),Math.sin(2*Math.PI*t/120)]),t=2*Math.cos(.6);return O(`polar-circle-region`,{x:[-.4,2.5],y:[-1.3,1.45],boundary:e,rays:[{from:[0,0],to:[t*Math.cos(.6),t*Math.sin(.6)],label:{text:`r from 0 to 2 cos θ`,at:[1.25,1.15],anchor:`end`}}],guides:[Array.from({length:21},(e,t)=>[.38*Math.cos(.6*t/20),.38*Math.sin(.6*t/20)])],edgeLabels:[{text:`r = 2 cos θ`,at:[2.45,-1.15],anchor:`end`},{text:`θ`,at:[.5,.11],anchor:`middle`}]})},"tilted-square-uv":()=>{let e=e=>[[e/2,e/2],[(e+2)/2,(e-2)/2]],t=e=>[[e/2,-e/2],[(e+2)/2,(2-e)/2]];return O(`tilted-square-uv`,{x:[-.4,2.6],y:[-1.45,1.45],boundary:[[0,0],[1,1],[2,0],[1,-1]],guides:[.5,1,1.5].flatMap(n=>[e(n),t(n)]),edgeLabels:[{text:`x + y = 0`,at:[.4,-.72],anchor:`end`},{text:`x − y = 0`,at:[.4,.72],anchor:`end`},{text:`x + y = 2`,at:[1.6,.72],anchor:`start`},{text:`x − y = 2`,at:[1.6,-.72],anchor:`start`}],name:{text:`D`,at:[1,.12]}})},"hyperbola-region-uv":()=>O(`hyperbola-region-uv`,{x:[-.2,2.6],y:[-.2,3.4],boundary:[...ur(e=>e,1,Math.sqrt(3),10),...ur(e=>3/e,Math.sqrt(3),1),...ur(e=>3*e,1,1/Math.sqrt(3),10),...ur(e=>1/e,1/Math.sqrt(3),1)],guides:[ur(e=>2/e,Math.sqrt(2/3),Math.sqrt(2)),ur(e=>2*e,1/Math.sqrt(2),Math.sqrt(1.5),10)],edgeLabels:[{text:`y = x`,at:[1.55,1.2],anchor:`start`},{text:`xy = 3`,at:[1.6,2.3],anchor:`start`},{text:`y = 3x`,at:[.7,2.75],anchor:`end`},{text:`xy = 1`,at:[.55,1.05],anchor:`end`}],name:{text:`D`,at:[1.05,2]}}),"half-disk-center":()=>O(`half-disk-center`,{x:[-2.5,2.5],y:[-.4,2.5],boundary:Array.from({length:121},(e,t)=>[2*Math.cos(Math.PI*t/120),2*Math.sin(Math.PI*t/120)]),points:[{at:[0,8/(3*Math.PI)],label:`balance point ≈ (0, 0.85)`,labelAt:[0,.45]}],edgeLabels:[{text:`x² + y² = 4`,at:[2.45,1.95],anchor:`end`}]}),"tetrahedron-column":()=>lr(`tetrahedron-column`,{axes:{x:5,y:3,z:5},ticks:{x:[1,2,3,4],y:[1,2],z:[1,2,3,4]},edges:[[[4,0,0],[0,2,0],[0,0,4],[4,0,0]]],shadow:[[0,0,0],[4,0,0],[0,2,0]],columns:[{from:[.8,1,0],to:[.8,1,1.2],label:{text:`z from 0 to 4 − x − 2y`,at:[0,1.31,1.57],anchor:`start`}}],labels:[{text:`x + 2y + z = 4`,at:[0,1,2.6],anchor:`start`},{text:`D`,at:[2.2,.75,0],className:`region-name`}]}),"cylinder-column":()=>{let e=e=>Array.from({length:121},(t,n)=>[2*Math.cos(Math.PI*n/60),2*Math.sin(Math.PI*n/60),e]),t=[Math.atan2(-2,1.1),Math.atan2(2,-1.1)].map(e=>[[2*Math.cos(e),2*Math.sin(e),0],[2*Math.cos(e),2*Math.sin(e),3]]);return lr(`cylinder-column`,{axes:{x:3.2,y:3,z:4.2},ticks:{x:[1,2],y:[1,2],z:[1,2,3]},edges:[e(0),e(3),...t,[[0,0,0],[1,1,0]]],shadow:e(0),columns:[{from:[1,1,0],to:[1,1,3],label:{text:`z from 0 to 3`,at:[1,1.15,1.6],anchor:`start`}}],labels:[{text:`r`,at:[.75,.58,0],anchor:`end`},{text:`x² + y² = 4`,at:[0,2.15,2.2],anchor:`start`},{text:`z = 3`,at:[0,-.9,3.25],anchor:`middle`},{text:`D`,at:[.6,-1.4,0],className:`region-name`}]})},"contour-m2p1":()=>or(`contour-m2p1`,{f:(e,t)=>e**3-3*e+t*t,x:[-2.5,2.5],y:[-2,2],region:`D`,levels:[-6,-4,-2,-1,0,1,2,3,4,6,8],labelNear:{0:[.3,-.93],2:[1.95,.35]},marks:[{at:[0,1],label:`P`,arrow:{to:[.6,1],label:`u`}},{at:[1,1.5],label:`A`},{at:[1,.5],label:`B`}],path:{points:Array.from({length:41},(e,t)=>[2*t/40,-.9*Math.sin(Math.PI*t/40)]),label:`C`,start:`S`,end:`E`}}),"wires-m2p1":()=>D(`wires-m2p1`,[{curve:dr(3,-Math.PI/2,Math.PI/2),label:`(i)`},{curve:dr(3,0,Math.PI),label:`(ii)`},{curve:dr(3,Math.PI,2*Math.PI),label:`(iii)`},{curve:dr(3,0,2*Math.PI),label:`(iv)`}],4),"fields-m2p1":()=>D(`fields-m2p1`,[{field:(e,t)=>[t,e],label:`E`},{field:(e,t)=>[-t,e],label:`F`},{field:e=>[1,e],label:`G`}]),"contour-m2p2":()=>or(`contour-m2p2`,{f:(e,t)=>(e*e-1)**2+t*t,x:[-2,2],y:[-1.5,1.5],region:`D`,levels:[.25,.5,1,2,4,8],labelNear:{1:[-.6,1.1],2:[1.3,1.2]},marks:[{at:[.5,1.1],label:`P`,arrow:{to:[.5,1.45],label:`u`}},{at:[1.5,0],label:`A`},{at:[0,-1.2],label:`B`}],path:{points:Array.from({length:41},(e,t)=>{let n=t/40;return[-1+2*n,1+Math.SQRT2*n-n-.6*Math.sin(Math.PI*n)]}),label:`C`,start:`S`,end:`E`}}),"fields-m2p2":()=>D(`fields-m2p2`,[{field:(e,t)=>[t,-e],label:`E`},{field:(e,t)=>[e,t],label:`F`},{field:(e,t)=>[t,1],label:`G`}]),"contour-m2p3":()=>or(`contour-m2p3`,{f:(e,t)=>e**3-3*e-3*t*t,x:[-2.5,2.5],y:[-1.5,1.5],region:`D`,levels:[-8,-4,-2,0,1,2,4],labelNear:{0:[-.3,.5],1:[-1,.58],2:[2,.3]},marks:[{at:[.5,1],label:`P`,arrow:{to:[.5,1.4],label:`u`}},{at:[-2,0],label:`A`},{at:[-1,0],label:`Q`},{at:[1,0],label:`R`}],path:{points:Array.from({length:41},(e,t)=>[2-2*t/40,-.8*Math.sin(Math.PI*t/40)]),label:`C`,start:`S`,end:`E`}})};function mr(e){let t=pr[e];return t?t():`<p class="figure-missing">Figure "${e}" isn't available.</p>`}var A=2*Math.PI,j=(e,t,n,r=[8,8],i=`accent`)=>({u:e,v:t,lines:r,point:n,color:i}),hr=[j([0,4],[0,1],(e,t)=>[e,t*(4-e)/2,(4-e)*(1-t)],[6,5],`pink`),j([0,4],[0,1],(e,t)=>[e,t*(4-e)/2,0],[4,3]),j([0,2],[0,1],(e,t)=>[0,e,t*(4-2*e)],[4,3]),j([0,4],[0,1],(e,t)=>[e,0,t*(4-e)],[4,3])],gr=[([e,t,n])=>e+2*t+n-4,([,,e])=>e,([e])=>e,([,e])=>e],_r=(e,t,n,r=`accent`)=>({u:e,v:[0,A],lines:[14,24],point:(e,r)=>[t(e)*Math.cos(r),t(e)*Math.sin(r),n(e)],color:r}),vr=(e,t)=>({u:[-t,t],v:[-t,t],lines:[17,17],point:(t,n)=>[t,n,e(t,n)],color:`accent`}),yr={title:`The solid`,text:`It's $x, y, z \\ge 0$ and $x + 2y + z \\le 4$: three flat walls on the coordinate planes and a slanted face (pink) on the plane $x + 2y + z = 4$.`},br=j([0,4],[0,1],(e,t)=>[e,t*(4-e)/2,0],[8,6],`dark`),xr=j([0,4],[0,1],(e,t)=>[e,0,t*(4-e)],[8,6],`dark`),Sr={from:[0,0,0],to:[4,0,0],label:`x from 0 to 4`},Cr=j([0,2],[0,A],(e,t)=>[e*Math.cos(t),e*Math.sin(t),0],[4,24],`dark`),wr=j([2,2],[0,A],(e,t)=>[e*Math.cos(t),e*Math.sin(t),0],[0,1],`dark`),Tr={from:[0,0,0],to:[Math.SQRT2,Math.SQRT2,0],label:`r from 0 to 2`},Er=e=>[{title:`Middle bounds: $r$`,text:`Fix an angle $\\theta$ and walk out from the center along that ray: $r$ runs from $0$ to the edge of the shadow, $r = 2$. (This ray is $\\theta = \\tfrac\\pi4$, the one through $(1, 1)$.)`,overlays:[Cr],segments:[Tr]},{title:`Outer bounds: $\\theta$`,text:`The rays cover the whole disk as $\\theta$ goes once around: $0 \\le \\theta \\le 2\\pi$. All together: ${e}, with the extra $r$ from $dV = r\\,dz\\,dr\\,d\\theta$.`,overlays:[wr],segments:[Tr]}],Dr={"3d-quadrics":[{label:`Ellipsoid`,equation:`x^2 + y^2 + \\tfrac{z^2}{4} = 1`,meshes:[_r([0,Math.PI],e=>Math.sin(e),e=>2*Math.cos(e))],implicit:[([e,t,n])=>e*e+t*t+n*n/4-1]},{label:`Elliptic paraboloid`,equation:`z = x^2 + y^2`,meshes:[_r([0,1.5],e=>e,e=>e*e)],implicit:[([e,t,n])=>n-(e*e+t*t)]},{label:`Hyperbolic paraboloid`,equation:`z = y^2 - x^2`,meshes:[vr((e,t)=>t*t-e*e,1.4)],implicit:[([e,t,n])=>n-(t*t-e*e)]},{label:`Cone`,equation:`z^2 = x^2 + y^2`,meshes:[_r([-1.5,1.5],e=>Math.abs(e),e=>e)],implicit:[([e,t,n])=>n*n-(e*e+t*t)]},{label:`Hyperboloid of one sheet`,equation:`x^2 + y^2 - z^2 = 1`,meshes:[_r([-1.3,1.3],Math.cosh,Math.sinh)],implicit:[([e,t,n])=>e*e+t*t-n*n-1]},{label:`Hyperboloid of two sheets`,equation:`z^2 - x^2 - y^2 = 1`,meshes:[_r([0,1.4],Math.sinh,Math.cosh),_r([0,1.4],Math.sinh,e=>-Math.cosh(e))],implicit:[([e,t,n])=>n*n-e*e-t*t-1]}],"3d-saddle":[{label:`Saddle`,equation:`z = x^2 - y^2`,meshes:[vr((e,t)=>e*e-t*t,1.3)],implicit:[([e,t,n])=>n-(e*e-t*t)],marks:[{at:[0,0,0],label:`saddle point`}]}],"3d-roof-solid":[{label:`Solid under z = x + y²`,equation:`0 \\le z \\le x + y^2,\\ 0 \\le x \\le 2,\\ 0 \\le y \\le 2`,meshes:[j([0,2],[0,2],(e,t)=>[e,t,e+t*t],[10,10],`pink`),j([0,2],[0,1],(e,t)=>[e,0,t*e]),j([0,2],[0,1],(e,t)=>[e,2,t*(e+4)]),j([0,2],[0,1],(e,t)=>[0,e,t*e*e]),j([0,2],[0,1],(e,t)=>[2,e,t*(2+e*e)]),j([0,2],[0,2],(e,t)=>[e,t,0],[4,4])],implicit:[([e,t,n])=>n-(e+t*t),([,e])=>e,([,e])=>e-2,([e])=>e,([e])=>e-2,([,,e])=>e],segments:[{from:[1.5,1.5,0],to:[1.5,1.5,3.75],label:`f(1.5, 1.5) = 3.75`}],steps:[{title:`The solid`,text:`Everything between the floor $z = 0$ and the roof $z = x + y^2$ (pink), above the square $0 \\le x \\le 2$, $0 \\le y \\le 2$.`},{title:`Inside bounds: $z$`,text:`Stand on a point $(x, y)$ of the floor and go straight up: from the floor, $z = 0$, to the roof, $z = x + y^2$. So $0 \\le z \\le x + y^2$. At $(1.5, 1.5)$: up to $1.5 + 2.25 = 3.75$.`,segments:[{from:[1.5,1.5,0],to:[1.5,1.5,3.75],label:`z from 0 to x + y²`}]},{title:`The shadow`,text:`The columns stand on the square $0 \\le x \\le 2$, $0 \\le y \\le 2$, shaded on the floor. It's a rectangle, so the other limits will be plain numbers.`,overlays:[j([0,2],[0,2],(e,t)=>[e,t,0],[6,6],`dark`)]},{title:`Middle bounds: $y$`,text:`Fix one $x$, like $x = 1$, and walk across the shadow in the $y$ direction: $0 \\le y \\le 2$, the same for every $x$.`,segments:[{from:[1,0,0],to:[1,2,0],label:`y from 0 to 2`}]},{title:`Outer bounds: $x$`,text:`Those rows exist for $0 \\le x \\le 2$. All together: $\\int_0^2 \\int_0^2 \\int_0^{x + y^2} dz\\,dy\\,dx = \\tfrac{28}{3}$, the volume.`,segments:[{from:[0,0,0],to:[2,0,0],label:`x from 0 to 2`}]}]}],"3d-tetrahedron":[{label:`Columns up (z first)`,equation:`x, y, z \\ge 0,\\ x + 2y + z \\le 4`,meshes:hr,implicit:gr,segments:[{from:[1,.5,0],to:[1,.5,2],label:`z from 0 to 2`}],steps:[yr,{title:`Inside bounds: $z$`,text:`Stand on a point $(x, y)$ of the floor and go straight up. You start at the floor, $z = 0$, and leave through the slanted face, where $z = 4 - x - 2y$. So $0 \\le z \\le 4 - x - 2y$. At $(1, 0.5)$: from $0$ to $4 - 1 - 1 = 2$.`,segments:[{from:[1,.5,0],to:[1,.5,2],label:`z from 0 to 4 − x − 2y`}]},{title:`The shadow`,text:`Columns exist only where they have room: $4 - x - 2y \\ge 0$, so $x + 2y \\le 4$, along with $x, y \\ge 0$. That's the triangle with corners $(0, 0)$, $(4, 0)$, $(0, 2)$, shaded on the floor.`,overlays:[br]},{title:`Middle bounds: $y$`,text:`Fix one $x$, like $x = 1$, and walk across the shadow in the $y$ direction: from $y = 0$ to the edge $x + 2y = 4$, where $y = \\tfrac{4 - x}{2}$. At $x = 1$: from $0$ to $1.5$.`,overlays:[br],segments:[{from:[1,0,0],to:[1,1.5,0],label:`y from 0 to (4 − x)/2`}]},{title:`Outer bounds: $x$`,text:`Those rows exist for $x$ from $0$ to $4$, the triangle's corners on the $x$-axis. All together: $\\int_0^4 \\int_0^{(4 - x)/2} \\int_0^{4 - x - 2y} dz\\,dy\\,dx = \\tfrac{16}{3}$.`,overlays:[br],segments:[Sr]}]},{label:`Columns sideways (y first)`,equation:`x, y, z \\ge 0,\\ x + 2y + z \\le 4`,meshes:hr,implicit:gr,segments:[{from:[1,0,1],to:[1,1,1],label:`y from 0 to 1`}],steps:[yr,{title:`Inside bounds: $y$`,text:`Stand on a point $(x, z)$ of the wall $y = 0$ and go in the $y$ direction. You start at the wall, $y = 0$, and leave through the slanted face, where $2y = 4 - x - z$. So $0 \\le y \\le \\tfrac{4 - x - z}{2}$. At $(x, z) = (1, 1)$: from $0$ to $1$.`,segments:[{from:[1,0,1],to:[1,1,1],label:`y from 0 to (4 − x − z)/2`}]},{title:`The shadow, on the wall`,text:`These columns have room where $\\tfrac{4 - x - z}{2} \\ge 0$: $x + z \\le 4$, along with $x, z \\ge 0$. That's a triangle on the wall $y = 0$, with corners $(0, 0)$, $(4, 0)$, $(0, 4)$ in $(x, z)$.`,overlays:[xr]},{title:`Middle bounds: $z$`,text:`Fix one $x$, like $x = 1$, and go up the wall: $z$ runs from $0$ to the edge $x + z = 4$, where $z = 4 - x$. At $x = 1$: from $0$ to $3$.`,overlays:[xr],segments:[{from:[1,0,0],to:[1,0,3],label:`z from 0 to 4 − x`}]},{title:`Outer bounds: $x$`,text:`Those lines exist for $x$ from $0$ to $4$. All together: $\\int_0^4 \\int_0^{4 - x} \\int_0^{(4 - x - z)/2} dy\\,dz\\,dx = \\tfrac{16}{3}$, the same volume.`,overlays:[xr],segments:[Sr]}]}],"3d-can":[{label:`The can`,equation:`x^2 + y^2 \\le 4,\\ 0 \\le z \\le 3`,meshes:[j([0,3],[0,A],(e,t)=>[2*Math.cos(t),2*Math.sin(t),e],[6,24]),j([0,2],[0,A],(e,t)=>[e*Math.cos(t),e*Math.sin(t),3],[4,24]),j([0,2],[0,A],(e,t)=>[e*Math.cos(t),e*Math.sin(t),0],[4,24])],implicit:[([e,t])=>e*e+t*t-4,([,,e])=>e-3,([,,e])=>e],segments:[{from:[1,1,0],to:[1,1,3],label:`z from 0 to 3`}],steps:[{title:`The solid`,text:`It's $x^2 + y^2 \\le 4$ and $0 \\le z \\le 3$: a can of radius $2$ and height $3$. It's round around the $z$-axis, so cylindrical coordinates fit.`},{title:`Inside bounds: $z$`,text:`Above any point of the floor, a column runs from the bottom, $z = 0$, to the lid, $z = 3$. So $0 \\le z \\le 3$, whatever $r$ and $\\theta$ are.`,segments:[{from:[1,1,0],to:[1,1,3],label:`z from 0 to 3`}]},{title:`The shadow`,text:`The columns stand on the disk $x^2 + y^2 \\le 4$. In cylindrical coordinates that's $r^2 \\le 4$, so $r \\le 2$.`,overlays:[Cr]},...Er(`$\\int_0^{2\\pi} \\int_0^2 \\int_0^3 (\\ldots)\\, r\\,dz\\,dr\\,d\\theta$`)]},{label:`Under the paraboloid`,equation:`0 \\le z \\le 4 - x^2 - y^2`,meshes:[_r([0,2],e=>e,e=>4-e*e,`pink`),j([0,2],[0,A],(e,t)=>[e*Math.cos(t),e*Math.sin(t),0],[4,24])],implicit:[([e,t,n])=>n-(4-e*e-t*t),([,,e])=>e],segments:[{from:[1,1,0],to:[1,1,2],label:`z from 0 to 2`}],steps:[{title:`The solid`,text:`Everything between the floor $z = 0$ and the dome $z = 4 - x^2 - y^2$ (pink). Since $x^2 + y^2 = r^2$, the dome is $z = 4 - r^2$.`},{title:`Inside bounds: $z$`,text:`Above a point of the floor, go from the floor, $z = 0$, up to the dome, $z = 4 - r^2$. So $0 \\le z \\le 4 - r^2$. At $(1, 1)$, $r^2 = 2$: from $0$ to $2$.`,segments:[{from:[1,1,0],to:[1,1,2],label:`z from 0 to 4 − r²`}]},{title:`The shadow`,text:`Columns have room where the dome is above the floor: $4 - r^2 \\ge 0$, so $r \\le 2$. The shadow is the disk of radius $2$.`,overlays:[Cr]},...Er(`$\\int_0^{2\\pi} \\int_0^2 \\int_0^{4 - r^2} (\\ldots)\\, r\\,dz\\,dr\\,d\\theta$`)]}],"3d-ice-cream-cone":[{label:`Ice cream cone`,equation:`x^2 + y^2 + z^2 \\le 4,\\ z \\ge \\sqrt{x^2 + y^2}`,meshes:[_r([0,Math.PI/4],e=>2*Math.sin(e),e=>2*Math.cos(e),`pink`),_r([0,2],e=>e*Math.SQRT1_2,e=>e*Math.SQRT1_2)],implicit:[([e,t,n])=>e*e+t*t+n*n-4,([e,t,n])=>n-Math.hypot(e,t)],steps:[{title:`The solid`,text:`Inside the sphere $x^2 + y^2 + z^2 = 4$ (the pink scoop) and above the cone $z = \\sqrt{x^2 + y^2}$. A sphere is $\\rho = $ constant and a cone around the $z$-axis is $\\varphi = $ constant, so spherical coordinates fit.`},{title:`Inside bounds: $\\rho$`,text:`Pick a direction from the origin and go straight out along it: you start at the tip, $\\rho = 0$, and leave through the scoop, the sphere $\\rho = 2$. So $0 \\le \\rho \\le 2$, in every direction that stays in the solid.`,segments:[{from:[0,0,0],to:[2*Math.sin(Math.PI/8),0,2*Math.cos(Math.PI/8)],label:`ρ from 0 to 2`}]},{title:`Middle bounds: $\\varphi$`,text:`Those directions start straight up, $\\varphi = 0$, and tip down until they reach the cone. On the cone $z = \\sqrt{x^2 + y^2}$, $\\rho\\cos\\varphi = \\rho\\sin\\varphi$, so $\\varphi = \\tfrac\\pi4$. So $0 \\le \\varphi \\le \\tfrac\\pi4$ (the thick arc).`,overlays:[j([0,Math.PI/4],[0,0],e=>[2*Math.sin(e),0,2*Math.cos(e)],[0,0],`dark`)]},{title:`Outer bounds: $\\theta$`,text:`Swing that arc once around the $z$-axis, tracing the rim: $0 \\le \\theta \\le 2\\pi$. All together: $\\int_0^{2\\pi} \\int_0^{\\pi/4} \\int_0^2 (\\ldots)\\, \\rho^2 \\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta$.`,overlays:[j([Math.PI/4,Math.PI/4],[0,A],(e,t)=>[2*Math.sin(e)*Math.cos(t),2*Math.sin(e)*Math.sin(t),2*Math.cos(e)],[0,1],`dark`),j([0,Math.PI/4],[0,0],e=>[2*Math.sin(e),0,2*Math.cos(e)],[0,0],`dark`)]}]}]};function Or(e,t=40){let n=([e,t],n)=>e+(t-e)*n,r=(e,t)=>t===0?0:e/t,i=[];for(let a=0;a<=e.lines[0];a++){let o=n(e.u,r(a,e.lines[0]));i.push(Array.from({length:t+1},(r,i)=>e.point(o,n(e.v,i/t))))}for(let a=0;a<=e.lines[1];a++){let o=n(e.v,r(a,e.lines[1]));i.push(Array.from({length:t+1},(r,i)=>e.point(n(e.u,i/t),o)))}return i}function kr([e,t,n],r,i){let a=e*Math.cos(r)-t*Math.sin(r),o=e*Math.sin(r)+t*Math.cos(r);return{x:a,y:o*Math.sin(i)+n*Math.cos(i),depth:-o*Math.cos(i)+n*Math.sin(i)}}function Ar(e){let t=e.meshes.flatMap(e=>Or(e,8).flat()),n=[0,1,2].map(e=>Math.min(...t.map(t=>t[e]))),r=[0,1,2].map(e=>Math.max(...t.map(t=>t[e]))),i=[0,1,2].map(e=>(n[e]+r[e])/2);return{center:i,radius:Math.max(...t.map(e=>Math.hypot(e[0]-i[0],e[1]-i[1],e[2]-i[2])))}}var jr=[-.35,1.45];function Mr(e,t,n,r,i){let a=e.getContext(`2d`);if(!a)return;let o=window.devicePixelRatio||1,s=e.clientWidth,c=e.clientHeight;(e.width!==Math.round(s*o)||e.height!==Math.round(c*o))&&(e.width=Math.round(s*o),e.height=Math.round(c*o)),a.setTransform(o,0,0,o,0,0),a.clearRect(0,0,s,c);let l=getComputedStyle(document.documentElement),u={accent:l.getPropertyValue(`--accent`).trim()||`#2f5fd0`,pink:l.getPropertyValue(`--figure-pink`).trim()||`#c2307a`,dark:l.getPropertyValue(`--text`).trim()||`#22252b`},d=l.getPropertyValue(`--muted`).trim()||`#6c717b`,{center:f,radius:p}=Ar(t),m=Math.min(s,c)*.4/p,h=e=>{let t=kr([e[0]-f[0],e[1]-f[1],e[2]-f[2]],n,r);return{x:s/2+t.x*m,y:c/2-t.y*m,depth:t.depth}};a.lineWidth=1,a.strokeStyle=d,a.fillStyle=d,a.font=`14px -apple-system, sans-serif`;let g=p*1.2;for(let[e,t]of[[`x`,[g,0,0]],[`y`,[0,g,0]],[`z`,[0,0,g]]]){let n=h([-t[0]*.2,-t[1]*.2,-t[2]*.2]),r=h(t);a.beginPath(),a.moveTo(n.x,n.y),a.lineTo(r.x,r.y),a.stroke(),a.fillText(e,r.x+4,r.y-4)}let _=[];for(let e of t.meshes)for(let t of Or(e)){let n=t.map(h);for(let t=1;t<n.length;t++)_.push({a:n[t-1],b:n[t],depth:(n[t-1].depth+n[t].depth)/2,color:u[e.color]})}_.sort((e,t)=>e.depth-t.depth);let v=_.map(e=>e.depth),ee=Math.max(...v),y=Math.min(...v);a.lineWidth=1.4;let te=i?.45:1;for(let e of _)a.globalAlpha=te*(.25+.75*((e.depth-y)/(ee-y||1))),a.strokeStyle=e.color,a.beginPath(),a.moveTo(e.a.x,e.a.y),a.lineTo(e.b.x,e.b.y),a.stroke();a.globalAlpha=1,a.strokeStyle=u.dark;for(let e of i?.overlays??[]){let t=e.lines.includes(0);a.lineWidth=t?2.6:1,a.globalAlpha=t?.9:.4;for(let t of Or(e)){let e=t.map(h);a.beginPath(),e.forEach((e,t)=>t?a.lineTo(e.x,e.y):a.moveTo(e.x,e.y)),a.stroke()}}a.globalAlpha=1;for(let e of t.marks??[]){let t=h(e.at);a.fillStyle=u.pink,a.beginPath(),a.arc(t.x,t.y,5,0,A),a.fill(),a.fillStyle=d,a.fillText(e.label,t.x+8,t.y+16)}let ne=u.dark;for(let e of(i?i.segments:t.segments)??[]){let t=h(e.from),n=h(e.to);a.strokeStyle=ne,a.fillStyle=ne,a.lineWidth=3.5,a.beginPath(),a.moveTo(t.x,t.y),a.lineTo(n.x,n.y),a.stroke();for(let e of[t,n])a.beginPath(),a.arc(e.x,e.y,4,0,A),a.fill();a.fillText(e.label,n.x+8,n.y-6)}}var Nr=`Tap **Next** to build the integral one bound at a time, with each piece lit up in 3D.`;function Pr(e,t){let n=Dr[e],r=n.length>1?`<div class="surface-choices" role="group" aria-label="Choose a surface">${n.map((e,t)=>`<button type="button" class="surface-choice" data-choice="${t}" aria-pressed="${t===0}">${e.label}</button>`).join(``)}</div>`:``,i=n.some(e=>e.steps?.length)?`<div class="bounds-steps"${n[0].steps?.length?``:` hidden`}>
        <p class="bounds-heading"><strong>Find the bounds</strong> <span class="bounds-count"></span></p>
        <div class="bounds-text" aria-live="polite">${t(Nr)}</div>
        <div class="bounds-buttons">
          <button type="button" data-step="-1" disabled>← Back</button>
          <button type="button" data-step="1">Next →</button>
        </div>
      </div>`:``;return`<div class="surface3d" data-surface="${e}">
      ${r}
      <canvas tabindex="0" role="img" aria-label="${n[0].label}, a 3D surface. Drag or use the arrow keys to turn it."></canvas>
      <p class="surface-equation">${t(`$${n[0].equation}$`)}</p>
      <div class="surface-tilt">
        <button type="button" data-tilt="1" aria-label="Tilt to look from higher up">Tilt ↑</button>
        <button type="button" data-tilt="-1" aria-label="Tilt to look from lower down">Tilt ↓</button>
        <span class="surface-hint">Drag sideways to spin it.</span>
      </div>
      ${i}
    </div>`}function Fr(e,t){for(let n of e.querySelectorAll(`.surface3d`)){let e=Dr[n.dataset.surface],r=n.querySelector(`canvas`),i=e[0],a=-1,o=-.6,s=.45,c=!window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,l=!0,u=()=>Mr(r,i,o,s,i.steps?.[a]),d=()=>{c=!1},f=()=>{let e=n.querySelector(`.bounds-steps`),r=i.steps??[];if(!e)return;e.hidden=r.length===0;let o=r[a];e.querySelector(`.bounds-count`).innerHTML=o?`· Step ${a+1} of ${r.length}: ${t(o.title)}`:``,e.querySelector(`.bounds-text`).innerHTML=t(o?o.text:Nr);let[s,c]=e.querySelectorAll(`.bounds-buttons button`);s.disabled=a<0,c.textContent=a===r.length-1?`Start over`:`Next →`},p=()=>{r.isConnected&&(c&&l&&(o+=.006,u()),requestAnimationFrame(p))};new IntersectionObserver(([e])=>{l=e.isIntersecting}).observe(r),new ResizeObserver(u).observe(r);let m=null;r.addEventListener(`pointerdown`,e=>{d(),m={x:e.clientX,y:e.clientY},r.setPointerCapture(e.pointerId)}),r.addEventListener(`pointermove`,e=>{m&&(o+=(e.clientX-m.x)*.01,e.pointerType===`mouse`&&(s=Math.min(jr[1],Math.max(jr[0],s+(e.clientY-m.y)*.01))),m={x:e.clientX,y:e.clientY},u())});let h=()=>{m=null};r.addEventListener(`pointerup`,h),r.addEventListener(`pointercancel`,h),r.addEventListener(`keydown`,e=>{let t={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key];t&&(e.preventDefault(),d(),o+=t[0],s=Math.min(jr[1],Math.max(jr[0],s+t[1])),u())}),n.addEventListener(`click`,o=>{let c=o.target.closest(`button`);if(c){if(d(),c.dataset.tilt)s=Math.min(jr[1],Math.max(jr[0],s+.15*Number(c.dataset.tilt)));else if(c.dataset.choice)i=e[Number(c.dataset.choice)],a=-1,n.querySelectorAll(`.surface-choice`).forEach(e=>e.setAttribute(`aria-pressed`,String(e===c))),n.querySelector(`.surface-equation`).innerHTML=t(`$${i.equation}$`),r.setAttribute(`aria-label`,`${i.label}, a 3D surface. Drag or use the arrow keys to turn it.`),f();else if(c.dataset.step){let e=i.steps?.length??0,t=a+Number(c.dataset.step);a=t>=e?-1:Math.max(-1,t),f()}u()}}),f(),u(),requestAnimationFrame(p)}}var Ir=[`recap`,`question`,`idea`,`theorem`,`example`,`check`,`figure`,`summary`,`problem`,`scratch`],Lr=/^>>>\s*(.+)$/,Rr=`<<<`;function zr(e){let t=[],n=[],r=null;for(let i of e.split(`
`)){let e=Lr.exec(i.trim());if(r){if(i.trim()===Rr)t.push({deeperTitle:r.title,text:Gr(r.lines)}),r=null;else if(e)throw Error(`"Go deeper: ${r.title}" is never closed with "${Rr}"`);else r.lines.push(i)}else e?(Gr(n)&&t.push({text:Gr(n)}),n=[],r={title:e[1].trim(),lines:[]}):n.push(i)}if(r)throw Error(`"Go deeper: ${r.title}" is never closed with "${Rr}"`);return Gr(n)&&t.push({text:Gr(n)}),t}var Br=`???`,Vr=`+++`;function Hr(e){return Ir.includes(e)}function Ur(e){return e.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``)}function Wr(e,t){let n=e.findIndex(e=>e.trim()===t);return n===-1?[e,void 0]:[e.slice(0,n),e.slice(n+1)]}var Gr=e=>e.join(`
`).trim();function Kr(e){let t={};if(e[0]?.trim()!==`---`)return{meta:t,rest:0};for(let n=1;n<e.length;n++){let r=e[n].trim();if(r===`---`)return{meta:t,rest:n+1};let i=r.indexOf(`:`);if(i===-1)throw Error(`Line ${n+1}: expected "key: value" in the header`);t[r.slice(0,i).trim()]=r.slice(i+1).trim()}throw Error(`The header starting on line 1 is never closed with "---"`)}function qr(e,t,n,r){let[i,a]=Wr(n,Vr),o={kind:e,title:t,body:Gr(i)};try{zr(o.body)}catch(e){throw Error(`Line ${r}: ${e.message}`)}if(a&&(o.deeper=Gr(a)),e===`check`){let[e,t]=Wr(i,Br);if(!t)throw Error(`Line ${r}: check block needs a "${Br}" line before its answer`);Object.assign(o,Jr(e,r)),o.answer=Gr(t)}return o}function Jr(e,t){let n=[],r=[],i;for(let t of e){let e=/^\s*- \[( |x)\] (.+)$/.exec(t),a=/^\s+why:\s*(.+)$/.exec(t),o=/^\s*answer(-up-to-constant)?:\s*(.+)$/.exec(t);e?r.push({correct:e[1]===`x`,text:e[2].trim()}):a&&r.length?r[r.length-1].why=a[1].trim():o?i={upToConstant:!!o[1],value:o[2].trim()}:n.push(t)}if(r.length&&i)throw Error(`Line ${t}: a check can have choices or a typed answer, not both`);if(r.length&&!r.some(e=>e.correct))throw Error(`Line ${t}: mark at least one choice as correct with "- [x]"`);return{body:Gr(n),...r.length?{choices:r}:{},...i?{expected:i}:{}}}function Yr(e){let t=e.replace(/\r\n/g,`
`).split(`
`),{meta:n,rest:r}=Kr(t),i=[],a=null;for(let e=r;e<t.length;e++){let n=t[e],r=e+1;if(a){n.trim()===`:::`?(i.push(qr(a.kind,a.title,a.body,a.startLine)),a=null):a.body.push(n);continue}if(n.trim()===``)continue;let o=/^:::([\w-]+)\s*(.*)$/.exec(n.trim());if(!o)throw Error(`Line ${r}: text outside a block`);let[,s,c]=o;if(!Hr(s))throw Error(`Line ${r}: unknown block type "${s}"`);a={kind:s,title:c.trim(),startLine:r,body:[]}}if(a)throw Error(`Line ${a.startLine}: "${a.kind}" block is never closed with ":::"`);return{meta:n,blocks:i}}var Xr=/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g;function Zr(e){let t=[],n=e.replace(/\r\n/g,`
`).split(/^:::term\s+/m).slice(1);for(let e of n){let n=e.lastIndexOf(`
:::`);if(n===-1)throw Error(`Glossary term "${e.split(`
`)[0]}" is never closed with ":::"`);let[r,...i]=e.slice(0,n).split(`
`),a=r.trim(),o=i.findIndex(e=>e.trim()===`---`);if(o===-1)throw Error(`Glossary term "${a}" needs a "---" line before its definition`);let s={};for(let e of i.slice(0,o)){let t=e.indexOf(`:`);t!==-1&&(s[e.slice(0,t).trim()]=e.slice(t+1).trim())}if(!s.name)throw Error(`Glossary term "${a}" needs a "name:" line`);t.push({id:a,name:s.name,lecture:s.lecture,anchor:s.anchor,sections:s.sections,why:s.why,definition:i.slice(o+1).join(`
`).trim()})}return t}function M(e){return e.replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`)}function N(t,n=!1,r=!1){let i=[],a=e=>(i.push(e),`PLACEHOLDER${i.length-1}END`),o=t.replace(/\$\$([\s\S]+?)\$\$/g,(t,n)=>a(e.renderToString(n.trim(),{displayMode:!0,throwOnError:!1}))).replace(/\$([^$\n]+?)\$/g,(t,n)=>a(e.renderToString(n,{displayMode:!1,throwOnError:!1}))).replace(Xr,(e,t,n)=>a(`<button type="button" class="term" data-term="${Ur(t)}">${M((n??t).trim())}</button>`)),s=r?o.replace(/[&<>]/g,e=>`&#${e.charCodeAt(0)};`):o;return(n?T.parseInline(s,{async:!1}):T.parse(s,{async:!1})).replace(/PLACEHOLDER(\d+)END/g,(e,t)=>i[Number(t)])}var Qr={recap:`Last time`,question:`Today`,idea:``,theorem:`Theorem`,example:`Example`,check:`Check yourself`,figure:`Figure`,summary:`Summary`,problem:`Problem`,scratch:`Scratch space`};function $r(e){return zr(e).map(e=>`deeperTitle`in e?`<details class="deeper step"><summary>Go deeper: ${N(e.deeperTitle,!0)}</summary>${N(e.text)}</details>`:N(e.text)).join(``)}function ei(e){return e.deeper?`<details class="deeper"><summary>Go deeper</summary>${N(e.deeper)}</details>`:``}function ti(e){let t=(e.choices??[]).filter(e=>!e.correct&&e.why);return t.length?`<div class="why-list"><p><strong>Why the other choices are wrong</strong></p><ul>${t.map(e=>`<li><strong>${N(e.text,!0)}</strong>: ${N(e.why,!0)}</li>`).join(``)}</ul></div>`:``}function ni(e){let t=`<p class="feedback" aria-live="polite"></p>`;if(e.choices){let n=e.choices.filter(e=>e.correct).length>1,r=e.choices.map(e=>{let t=e.why?`<div class="why" hidden>${N(e.why,!0)}</div>`:``;return`<div class="choice-wrap"><button type="button" class="choice" data-correct="${e.correct}">${N(e.text,!0)}</button>${t}</div>`}).join(``);return`${n?`<p class="hint">Select all that apply, then tap Check.</p>`:``}<div class="choices" data-multiple="${n}">${r}</div>${n?`<button type="button" class="check-choices">Check</button>`:``}${t}`}return e.expected?`<form class="typed-answer" data-expected="${M(e.expected.value)}" data-up-to-constant="${e.expected.upToConstant}">
        <input type="text" aria-label="Your answer" placeholder="Your answer, e.g. 2pi or x^2 y + x" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" />
        <button type="submit">Check</button>
      </form>${t}`:``}function ri(e){let t=e.title?N(e.title,!0):``,n=e.title?` id="part-${Ur(e.title)}"`:``,r=Qr[e.kind];switch(e.kind){case`idea`:return`<section class="block idea"${n}><h2 class="tag">${t}</h2>${$r(e.body)}${ei(e)}</section>`;case`figure`:return`<figure class="block figure">${e.title in Dr?Pr(e.title,e=>N(e,!0)):mr(e.title)}<figcaption>${N(e.body)}</figcaption></figure>`;case`check`:return`<section class="block check">
        <div class="label">${r}</div>
        ${N(e.body)}
        ${ni(e)}
        <details class="answer"><summary>Show answer</summary>${N(e.answer??``)}${ti(e)}</details>
        ${ei(e)}
      </section>`;default:{let i=t&&t!==r?`${r}: ${t}`:r;return`<section class="block ${e.kind}"${n}><div class="label">${i}</div>${$r(e.body)}${ei(e)}</section>`}}}function ii(e){return e.blocks.map(ri).join(`
`)}var ai=600;function oi(e,t){return e&&t.answer?null:t.error??`Something went wrong getting an answer. Try again.`}function si(e,t){return`<div class="ask-answer">
      <p class="ask-question"><strong>You asked:</strong> ${M(e)}</p>
      ${N(t,!1,!0)}
    </div>`}function ci(e,t,n,r=``){if(!r)return;e.insertAdjacentHTML(`beforeend`,`<section class="block ask">
      <div class="label">Ask a question</div>
      <p class="ask-intro">Stuck on something in this lecture? Ask, and Claude (an AI) answers using this lecture. Answers can be wrong, so check them against the lecture.</p>
      <form class="ask-form">
        <textarea name="question" rows="3" maxlength="${ai}" aria-label="Your question" placeholder="For example: why is there an extra r in polar coordinates?"></textarea>
        <button type="submit">Ask</button>
      </form>
      <p class="ask-status" aria-live="polite"></p>
      <div class="ask-answers"></div>
      <p class="ask-privacy">Your question and this lecture are sent to Anthropic to answer it.</p>
    </section>`);let i=e.lastElementChild,a=i.querySelector(`.ask-form`),o=a.querySelector(`textarea`),s=a.querySelector(`button`),c=i.querySelector(`.ask-status`),l=i.querySelector(`.ask-answers`);a.addEventListener(`submit`,async e=>{e.preventDefault();let i=o.value.trim();if(!i)c.textContent=`Type a question first.`;else if(!navigator.onLine)c.textContent=`Asking needs an internet connection. The lecture itself still works offline.`;else{s.disabled=!0,c.textContent=`Thinking… this can take 10 to 30 seconds.`;try{let e=await fetch(r,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({question:i,lectureTitle:t,lecture:n})}),a=await e.json().catch(()=>({})),s=oi(e.ok,a);if(s){c.textContent=s;return}l.insertAdjacentHTML(`afterbegin`,si(i,a.answer)),o.value=``,c.textContent=``}catch{c.textContent=`Couldn't reach the answer server. Check your internet connection and try again.`}finally{s.disabled=!1}}})}function li(){return{topics:{},recent:[]}}function ui(e,t){return`mock-final-${e}-${t}`}function di(e){return Math.min(15,Math.floor(e/2))}function fi(e){return e?1+3*(e.total-e.right)/(e.total+2):1}function pi(e,t,n=Math.random){let r=new Set(t.recent.slice(-di(e.length))),i=e.filter(e=>!r.has(e)),a=i.length?i:e;if(!a.length)return null;let o=new Map;for(let e of a){let t=e.split(`#`)[0];o.set(t,[...o.get(t)??[],e])}let s=[...o.keys()],c=s.map(e=>fi(t.topics[e])),l=n()*c.reduce((e,t)=>e+t,0),u=s[s.length-1];for(let e=0;e<s.length;e++)if(l-=c[e],l<0){u=s[e];break}let d=o.get(u);return d[Math.min(d.length-1,Math.floor(n()*d.length))]}function mi(e,t,n){let r=t.split(`#`)[0],i=e.topics[r]??{total:0,right:0};return{topics:{...e.topics,[r]:{total:i.total+1,right:i.right+ +!!n}},recent:[...e.recent.filter(e=>e!==t),t].slice(-15)}}function hi(e){return Object.values(e.topics).reduce((e,t)=>({total:e.total+t.total,right:e.right+t.right}),{total:0,right:0})}function gi(e,t=3){return Object.entries(e.topics).filter(([,e])=>e.right<e.total).map(([e,t])=>({date:e,score:t})).sort((e,t)=>e.score.right/e.score.total-t.score.right/t.score.total||t.score.total-t.score.right-(e.score.total-e.score.right)).slice(0,t)}var _i=/^\d{4}-\d{2}-\d{2}#\d+$/,vi=/^\d{4}-\d{2}-\d{2}$/;function yi(e,t){let n;try{n=JSON.parse(e.getItem(t)??`null`)}catch{return li()}if(typeof n!=`object`||!n)return li();let{topics:r,recent:i}=n,a=li();if(typeof r==`object`&&r)for(let[e,t]of Object.entries(r)){let{total:n,right:r}=t??{};vi.test(e)&&Number.isInteger(n)&&Number.isInteger(r)&&r>=0&&r<=n&&(a.topics[e]={total:n,right:r})}return Array.isArray(i)&&(a.recent=i.filter(e=>typeof e==`string`&&_i.test(e)).slice(-15)),a}function bi(e,t,n){try{e.setItem(n,JSON.stringify(t))}catch{}}function xi(e){let t=[],n=!1,r=0;for(let i=0;i<e.length;i++){let a=e[i];a===`$`&&e[i-1]!==`\\`?n=!n:!n&&`.?!`.includes(a)&&e[i+1]===` `&&/[A-Z$[("]/.test(e[i+2]??``)&&(t.push(e.slice(r,i+1).trim()),r=i+2)}let i=e.slice(r).trim();return i?[...t,i]:t}function Si(e){return[...e.matchAll(Xr)].map(e=>Ur(e[1]))}function Ci(e){let t=new Set(e.map(e=>e.id)),n=new Map;for(let r of e){let e=new Map;for(let n of[r.why??``,r.definition].flatMap(xi))for(let i of Si(n))i!==r.id&&t.has(i)&&!e.has(i)&&e.set(i,n);n.set(r.id,e)}let r=new Map(e.map(e=>[e.id,[]]));for(let t of e){let i=new Set([...n.get(t.id).keys(),...e.filter(e=>n.get(e.id).has(t.id)).map(e=>e.id)]);r.set(t.id,[...i].map(e=>({id:e,reasons:[t.id,e].flatMap(r=>{let i=n.get(r).get(r===t.id?e:t.id);return i?[{from:r,sentence:i}]:[]})})))}return r}function wi(e,t,n){return Array.from({length:e},(r,i)=>{let a=-Math.PI/2+2*Math.PI*i/e;return{x:t*Math.cos(a),y:n*Math.sin(a)}})}function Ti(e,t=14){let n=e.replace(/\s*\(.*\)\s*/,` `).trim().split(/\s+/),r=[];for(let e of n){let n=r.at(-1);n!==void 0&&n.length+1+e.length<=t?r[r.length-1]=`${n} ${e}`:r.push(e)}return r}var Ei=400,Di=350,Oi=15;function ki(e,t,n){return e.map((e,r)=>`<tspan x="${t.toFixed(1)}" y="${(n+r*Oi).toFixed(1)}">${M(e)}</tspan>`).join(``)}function Ai(e,t,n){let r={x:Ei/2,y:Di/2},i=wi(t.length,t.length>6?140:120,125).map(e=>({x:r.x+e.x,y:r.y+e.y})),a=i.map(e=>`<line x1="${r.x}" y1="${r.y}" x2="${e.x.toFixed(1)}" y2="${e.y.toFixed(1)}"/>`).join(``),o=t.map((e,t)=>{let r=i[t];return`<a href="${n(e.id)}" class="map-node">
          <title>${M(e.name)}</title>
          <circle cx="${r.x.toFixed(1)}" cy="${r.y.toFixed(1)}" r="5"/>
          <text>${ki(Ti(e.name,12),r.x,r.y+19)}</text>
        </a>`}).join(``),s=Ti(e.name,16);return`<svg class="map-ring" viewBox="0 0 ${Ei} ${Di}" role="group" aria-label="${M(e.name)} and the ${t.length} words it links to">
      <g class="map-lines">${a}</g>
      ${o}
      <g class="map-center">
        <ellipse cx="${r.x}" cy="${r.y}" rx="72" ry="${18+s.length*8}"/>
        <text>${ki(s,r.x,r.y+5-(s.length-1)*Oi/2)}</text>
      </g>
    </svg>`}function ji(e,t,n,r){let i=[...e].sort((e,t)=>e.name.localeCompare(t.name)).map(e=>`<li data-name="${M(e.name.toLowerCase())}"><a href="${n(e.id)}">${M(e.name)}
          <span class="map-count">${t(e.id)} links</span></a></li>`).join(``);return`<div class="map-finder">
      <input type="search" class="map-find" placeholder="Find a word, like gradient" aria-label="Find a word on the concept map" autocomplete="off">
      <ul class="map-words"${r?``:` hidden`}>${i}</ul>
      <p class="map-none" hidden>No word matches that. Try a shorter part of it.</p>
    </div>`}function Mi(e,t){let n=e.querySelector(`.map-find`),r=e.querySelector(`.map-words`),i=e.querySelector(`.map-none`);n&&r&&i&&n.addEventListener(`input`,()=>{let e=n.value.trim().toLowerCase(),a=0;for(let t of r.querySelectorAll(`li`))t.hidden=!t.dataset.name.includes(e),a+=+!t.hidden;r.hidden=!t&&!e,i.hidden=a>0})}var Ni=`bookmarks`;function Pi(e,t){return e===t?Ni:`${Ni}-${e}`}var Fi=(e,t)=>e.lectureDate===t.lectureDate&&e.partSlug===t.partSlug;function Ii(e,t,n){return e.some(e=>Fi(e,{lectureDate:t,partSlug:n}))}function Li(e,t){return Ii(e,t.lectureDate,t.partSlug)?e.filter(e=>!Fi(e,t)):[t,...e]}var Ri=e=>typeof e==`string`&&e.length>0&&e.length<=300;function zi(e){if(typeof e!=`object`||!e)return!1;let{lectureDate:t,lectureTitle:n,partSlug:r,partTitle:i}=e;return Ri(t)&&/^\d{4}-\d{2}-\d{2}$/.test(t)&&Ri(n)&&Ri(r)&&/^[a-z0-9-]+$/.test(r)&&Ri(i)}function Bi(e,t=Ni){let n;try{n=JSON.parse(e.getItem(t)??`[]`)}catch{return[]}return Array.isArray(n)?n.filter(zi).map(({lectureDate:e,lectureTitle:t,partSlug:n,partTitle:r})=>({lectureDate:e,lectureTitle:t,partSlug:n,partTitle:r})):[]}function Vi(e,t,n=Ni){try{e.setItem(n,JSON.stringify(t))}catch{}}var Hi=`last-read`;function Ui(e,t){return e===t?Hi:`${Hi}-${e}`}var Wi=(e,t=300)=>typeof e==`string`&&e.length>0&&e.length<=t;function Gi(e,t=Hi){let n;try{n=JSON.parse(e.getItem(t)??`null`)}catch{return null}if(typeof n!=`object`||!n)return null;let{lectureDate:r,lectureTitle:i,partSlug:a,partTitle:o}=n;if(!Wi(r,20)||!/^\d{4}-\d{2}-\d{2}$/.test(r)||!Wi(i))return null;let s=Wi(a)&&/^[a-z0-9-]+$/.test(a)&&Wi(o);return{lectureDate:r,lectureTitle:i,partSlug:s?a:null,partTitle:s?o:null}}function Ki(e,t,n=Hi){try{e.setItem(n,JSON.stringify(t))}catch{}}var qi=`mistakes`;function Ji(e,t){return e===t?qi:`${qi}-${e}`}function Yi(e,t){return e.some(e=>e.key===t.key)?e:[t,...e]}function Xi(e,t){return e.filter(e=>e.key!==t)}function Zi(e){if(typeof e!=`object`||!e)return!1;let{key:t,lectureTitle:n}=e;return typeof t==`string`&&/^\d{4}-\d{2}-\d{2}#\d+$/.test(t)&&typeof n==`string`&&n.length>0&&n.length<=300}function Qi(e,t=qi){let n;try{n=JSON.parse(e.getItem(t)??`[]`)}catch{return[]}return Array.isArray(n)?n.filter(Zi).map(({key:e,lectureTitle:t})=>({key:e,lectureTitle:t})):[]}function $i(e,t,n=qi){try{e.setItem(n,JSON.stringify(t))}catch{}}var ea=2e3,ta=`notes`;function na(e,t){return e===t?ta:`${ta}-${e}`}var ra=(e,t,n)=>e.lectureDate===t&&e.partSlug===n;function ia(e,t,n){return e.find(e=>ra(e,t,n))}function aa(e,t){let n=e.filter(e=>!ra(e,t.lectureDate,t.partSlug)),r=t.text.trim().slice(0,ea);return r?[{...t,text:r},...n]:n}var oa=(e,t=300)=>typeof e==`string`&&e.length>0&&e.length<=t;function sa(e){if(typeof e!=`object`||!e)return!1;let{lectureDate:t,lectureTitle:n,partSlug:r,partTitle:i,text:a}=e;return oa(t)&&/^\d{4}-\d{2}-\d{2}$/.test(t)&&oa(n)&&oa(r)&&/^[a-z0-9-]+$/.test(r)&&oa(i)&&oa(a,2e3)}function ca(e,t=ta){let n;try{n=JSON.parse(e.getItem(t)??`[]`)}catch{return[]}return Array.isArray(n)?n.filter(sa).map(({lectureDate:e,lectureTitle:t,partSlug:n,partTitle:r,text:i})=>({lectureDate:e,lectureTitle:t,partSlug:n,partTitle:r,text:i})):[]}function la(e,t,n=ta){try{return e.setItem(n,JSON.stringify(t)),!0}catch{return!1}}function ua(e,t){let n=new Set(t);return e.filter(e=>e.lecture&&n.has(e.lecture))}function da(e,t=Math.random){let n=[...e];for(let e=n.length-1;e>0;e--){let r=Math.floor(t()*(e+1));[n[e],n[r]]=[n[r],n[e]]}return n}var fa=class{queue;seen=new Set;missed=[];knewFirstTry=0;total;constructor(e){this.queue=[...e],this.total=e.length}get current(){return this.queue[0]??null}get known(){return this.total-new Set(this.queue.map(e=>e.id)).size}get isRepeat(){return this.current!==null&&this.seen.has(this.current.id)}get wordNumber(){return this.seen.size+ +!this.isRepeat}answer(e){let t=this.queue.shift();if(!t)return;let n=!this.seen.has(t.id);this.seen.add(t.id),e?n&&this.knewFirstTry++:(this.missed.some(e=>e.id===t.id)||this.missed.push(t),this.queue.push(t))}},pa=/^\s*\*\*Common mistakes:?\*\*/m;function ma(e){let t=e.blocks.find(e=>e.kind===`summary`);if(!t)return null;let n=t.body.search(pa);return(n===-1?t.body:t.body.slice(0,n)).trim()||null}var ha={course:`Calc 3`,textbook:`Stewart, Calculus: Early Transcendentals, 9th edition, chapters 12 to 16`,source:`Lecture topics and sections copied from the instructor's Canvas course diary (titles only)`,sectionLabel:`Stewart`,notCopiedFrom:`Stewart`,license:`CC BY-NC-SA 4.0`,lectures:[{date:`2026-08-24`,title:`Introduction`,sections:[`12.1`]},{date:`2026-08-26`,title:`Vectors and the dot product`,sections:[`12.2`,`12.3`]},{date:`2026-08-28`,title:`Dot product applications and equations for planes`,sections:[`12.3`,`12.5`]},{date:`2026-08-31`,title:`Cross product`,sections:[`12.4`]},{date:`2026-09-02`,title:`Functions of several variables`,sections:[`14.1`]},{date:`2026-09-04`,title:`Level sets in 3D, quadric surfaces, intro to limits`,sections:[`14.1`,`12.6`,`14.2`]},{date:`2026-09-09`,title:`Limits in several variables`,sections:[`14.2`]},{date:`2026-09-11`,title:`Limit laws, continuity, and partial derivatives`,sections:[`14.2`,`14.3`]},{date:`2026-09-14`,title:`Applications of partial derivatives`,sections:[`14.3`,`14.4`]},{date:`2026-09-16`,title:`Chain rule`,sections:[`14.5`]},{date:`2026-09-18`,title:`More on the chain rule; directional derivatives and the gradient`,sections:[`14.5`,`14.6`]},{date:`2026-09-21`,title:`More on the gradient; overview of optimization`,sections:[`14.6`,`14.7`,`14.8`]},{date:`2026-09-25`,title:`Local min and max`,sections:[`14.7`]},{date:`2026-09-28`,title:`Absolute min and max`,sections:[`14.7`]},{date:`2026-09-30`,title:`Constrained min and max`,sections:[`14.8`]},{date:`2026-10-02`,title:`Introduction to space curves`,sections:[`13.1`,`13.2`,`13.3`,`13.4`]},{date:`2026-10-05`,title:`More on arc length; integrating functions on curves`,sections:[`13.3`,`16.2`]},{date:`2026-10-07`,title:`Vector fields and integrating them along curves`,sections:[`16.1`,`16.2`]},{date:`2026-10-09`,title:`More on integrating vector fields along curves; Fundamental Theorem of Line Integrals`,sections:[`16.2`,`16.3`]},{date:`2026-10-12`,title:`Conservative vector fields I`,sections:[`16.3`]},{date:`2026-10-14`,title:`Conservative vector fields II`,sections:[`16.3`]},{date:`2026-10-16`,title:`Intro to multiple integrals`,sections:[`15.1`]},{date:`2026-10-19`,title:`Integrating over more complicated regions`,sections:[`15.2`,`15.3`]},{date:`2026-10-23`,title:`Polar coordinates and applications of double integrals`,sections:[`15.3`,`15.4`]},{date:`2026-10-26`,title:`Triple integrals`,sections:[`15.6`]},{date:`2026-10-28`,title:`Integrating in cylindrical and spherical coordinates`,sections:[`15.7`,`15.8`]},{date:`2026-10-30`,title:`Changing coordinates I`,sections:[`15.9`]},{date:`2026-11-02`,title:`Changing coordinates II`,sections:[`15.9`]},{date:`2026-11-04`,title:`Surfaces in R3`,sections:[`16.6`]},{date:`2026-11-06`,title:`Area and integration on surfaces`,sections:[`16.6`,`16.7`]},{date:`2026-11-09`,title:`Green's Theorem`,sections:[`16.4`]},{date:`2026-11-11`,title:`Green's Theorem and conservative fields in 2D; flux in 2D`,sections:[`16.4`,`16.5`]},{date:`2026-11-13`,title:`The Divergence Theorem in 2D`,sections:[`16.5`,`16.6`,`16.7`,`16.8`,`16.9`]},{date:`2026-11-16`,title:`Surface integrals of vector fields and the divergence theorem in 3D`,sections:[`16.7`,`16.9`]},{date:`2026-11-30`,title:`Stokes' Theorem, including the definition of the curl`,sections:[`16.8`,`16.5`]},{date:`2026-12-02`,title:`More on Stokes' Theorem and understanding the curl; review of conservative fields`,sections:[`16.8`,`16.5`]},{date:`2026-12-04`,title:`Conservative vector fields in R3; Topology 101`,sections:[`16.8`]},{date:`2026-12-07`,title:`Electrostatics and Gauss's Law`,sections:[`16.9`]},{date:`2026-12-09`,title:`Maxwell's equations`,sections:[]}],exams:[{name:`Midterm 1`,date:`2026-09-22`,covers:[`12.1`,`12.2`,`12.3`,`12.4`,`12.5`,`12.6`,`14.1`,`14.2`,`14.3`,`14.4`,`14.5`],coverageNote:`the official list isn't saved here, so this is every lecture on chapter 12 and §14.1–14.5 before the exam`},{name:`Midterm 2`,date:`2026-10-20`,covers:[`14.6`,`14.7`,`14.8`,`13.1`,`13.2`,`13.3`,`13.4`,`16.1`,`16.2`,`16.3`],coverageNote:`13.2 through Example 4, 13.3 through Example 2, 13.4 through Example 2`},{name:`Midterm 3`,date:`2026-11-17`,covers:[`15.1`,`15.2`,`15.3`,`15.4`,`15.6`,`15.7`,`15.8`,`15.9`,`16.4`,`16.5`,`16.6`,`16.7`,`16.8`,`16.9`],coverageNote:`the instructor hasn't posted the exact list yet, so for now this is every lecture from Oct 16 to Nov 16`},{name:`Final`,date:`2026-12-14`,covers:`12.1,12.2,12.3,12.4,12.5,12.6,13.1,13.2,13.3,13.4,14.1,14.2,14.3,14.4,14.5,14.6,14.7,14.8,15.1,15.2,15.3,15.4,15.6,15.7,15.8,15.9,16.1,16.2,16.3,16.4,16.5,16.6,16.7,16.8,16.9`.split(`,`),coverageNote:`the instructor hasn't posted the list, so for now this is every section from the three midterms plus the lectures after them, from Nov 30 to Dec 9. Final Practice Test 1 covers everything through Nov 16; Final Practice Test 2 leans on Stokes' Theorem, Gauss's Law, and Maxwell's equations`}]},ga={course:`Probability Theory`,textbook:`Ross, A First Course in Probability, 10th edition`,source:`Lecture order follows Ross's chapters (section titles only). Lectures from Nov 30 on, and Nov 20, teach from Grinstead and Snell, Introduction to Probability (free from the AMS under the GNU Free Documentation License); the Nov 23 and Nov 25 lectures follow OpenStax Introductory Statistics 2e. Not tied to a real class schedule, so the dates are just the lecture order.`,sectionLabel:`Ross`,notCopiedFrom:`Ross`,lectures:[{date:`2026-11-20`,title:`Counting, permutations, and combinations`,sections:[`1.2`,`1.3`,`1.4`,`1.5`,`1.6`]},{date:`2026-11-23`,title:`Sample spaces, events, and counting`,sections:[`2.2`,`2.3`,`2.4`,`2.5`]},{date:`2026-11-25`,title:`Conditional probability, independence, and Bayes' rule`,sections:[`3.2`,`3.3`,`3.4`]},{date:`2026-11-30`,title:`Discrete random variables, expected value, and variance`,sections:[`4.1`,`4.2`,`4.3`,`4.4`,`4.5`,`4.9`]},{date:`2026-12-02`,title:`Binomial, geometric, Poisson, and hypergeometric distributions`,sections:[`4.6`,`4.7`,`4.8`]},{date:`2026-12-04`,title:`Continuous random variables, uniform and exponential`,sections:[`4.10`,`5.1`,`5.2`,`5.3`,`5.5`]},{date:`2026-12-07`,title:`The normal distribution, and functions of a random variable`,sections:[`5.4`,`5.7`]},{date:`2026-12-09`,title:`Joint distributions, independence, and sums`,sections:[`6.1`,`6.2`,`6.3`,`6.4`,`6.5`]},{date:`2026-12-11`,title:`Covariance, conditional expectation, and moment generating functions`,sections:[`7.2`,`7.4`,`7.5`,`7.7`,`7.8`]},{date:`2026-12-14`,title:`The law of large numbers and the central limit theorem`,sections:[`8.1`,`8.2`,`8.3`]}],exams:[{name:`Final`,date:`2026-12-16`,covers:`1.2,1.3,1.4,1.5,1.6,2.2,2.3,2.4,2.5,3.2,3.3,3.4,4.1,4.2,4.3,4.4,4.5,4.9,4.6,4.7,4.8,4.10,5.1,5.2,5.3,5.5,5.4,5.7,6.1,6.2,6.3,6.4,6.5,7.2,7.4,7.5,7.7,7.8,8.1,8.2,8.3`.split(`,`),coverageNote:`not tied to a real class, so this is every lecture in the course`}]},_a=`math241`;function va(e){return Object.entries(e).map(([e,t])=>({id:e.split(`/`).pop().replace(/-lectures\.json$/,``),name:t.course,sectionLabel:t.sectionLabel,notCopiedFrom:t.notCopiedFrom,license:t.license,lectures:t.lectures,exams:t.exams})).sort((e,t)=>Number(t.id===`math241`)-Number(e.id===`math241`)||e.name.localeCompare(t.name))}var ya=va(Object.assign({"../data/math241-lectures.json":ha,"../data/probability-lectures.json":ga}));function ba(e){return ya.find(t=>t.id===e)}function P(e){return Ur(e.name)}function xa(e,t){let n=new Set(t.covers??[]);return e.filter(e=>e.date<t.date&&e.sections.some(e=>n.has(e)))}function Sa(e){return e.filter(e=>e.covers?.length)}function Ca(e,t){let n=new Set(e.covers??[]),r=Sa(t).filter(t=>t.date<e.date);return r.length>0&&r.every(e=>e.covers.every(e=>n.has(e)))}var wa={sin:Math.sin,cos:Math.cos,tan:Math.tan,exp:Math.exp,ln:Math.log,log:Math.log,sqrt:Math.sqrt,arctan:Math.atan},Ta={pi:Math.PI,π:Math.PI,e:Math.E},Ea=[`x`,`y`,`z`,`t`];function Da(e){let t=[],n=e.replace(/\s+/g,``).replace(/\*\*/g,`^`).replace(/·|×/g,`*`).replace(/−/g,`-`),r=0;for(;r<n.length;){let e=n.slice(r),i=/^\d*\.?\d+/.exec(e);if(i){t.push({kind:`num`,value:Number(i[0])}),r+=i[0].length;continue}let a=/^[a-zπ]+/i.exec(e);if(a)t.push(...Oa(a[0].toLowerCase())),r+=a[0].length;else if(`+-*/^()`.includes(n[r]))t.push({kind:`op`,value:n[r]}),r++;else throw Error(`Unexpected "${n[r]}"`)}return ka(t)}function Oa(e){let t=[...Object.keys(wa),...Object.keys(Ta),...Ea].sort((e,t)=>t.length-e.length),n=[],r=e;for(;r;){let e=t.find(e=>r.startsWith(e));if(!e)throw Error(`Unknown name "${r}"`);n.push({kind:`name`,value:e}),r=r.slice(e.length)}return n}function ka(e){let t=[];for(let n of e){let e=t.at(-1),r=e&&(e.kind===`num`||e.kind===`name`&&!(e.value in wa)||e.kind===`op`&&e.value===`)`),i=n.kind===`num`||n.kind===`name`||n.kind===`op`&&n.value===`(`;r&&i&&t.push({kind:`op`,value:`*`}),t.push(n)}return t}function Aa(e){let t=0,n=()=>e[t],r=e=>n()?.kind===`op`&&n()?.value===e;function i(){let n=a();for(;r(`+`)||r(`-`);){let r=e[t++].value,i=a(),o=n;n=r===`+`?e=>o(e)+i(e):e=>o(e)-i(e)}return n}function a(){let n=o();for(;r(`*`)||r(`/`);){let r=e[t++].value,i=o(),a=n;n=r===`*`?e=>a(e)*i(e):e=>a(e)/i(e)}return n}function o(){if(r(`-`)){t++;let e=o();return t=>-e(t)}return r(`+`)?(t++,o()):s()}function s(){let e=c();if(r(`^`)){t++;let n=o();return t=>e(t)**+n(t)}return e}function c(){let n=e[t++];if(!n)throw Error(`The answer ends too early`);if(n.kind===`num`)return()=>n.value;if(n.kind===`name`){if(n.value in wa){let e=wa[n.value],t=r(`(`)?c():s();return n=>e(t(n))}return n.value in Ta?()=>Ta[n.value]:e=>e[n.value]}if(n.value===`(`){let e=i();if(!r(`)`))throw Error(`Missing ")"`);return t++,e}throw Error(`Unexpected "${n.value}"`)}let l=i();if(t<e.length)throw Error(`Unexpected "${e[t].value}"`);return l}function ja(e){let t=e.includes(`=`)?e.slice(e.lastIndexOf(`=`)+1):e;if(!t.trim())throw Error(`The answer is empty`);return Aa(Da(t))}function Ma(e){return ja(e)({x:0,y:0,z:0,t:0})}var Na=[{x:.37,y:1.21,z:.83,t:.52},{x:1.44,y:.29,z:1.67,t:1.13},{x:.91,y:1.58,z:.46,t:.77},{x:1.73,y:.64,z:1.12,t:1.49}];function Pa(e,t){return Math.abs(e-t)<=1e-6*Math.max(1,Math.abs(e),Math.abs(t))}function Fa(e,t,n=!1){let r=n?e.replace(/\+\s*c\s*$/i,``):e,i;try{i=ja(r)}catch{return`unreadable`}let a=ja(t),o=Na.map(e=>i(e)-a(e));if(o.some(e=>!Number.isFinite(e)))return`wrong`;let s=n?o[0]:0;return o.every(e=>Pa(e,s))?`correct`:`wrong`}var Ia=/\{\{([a-z-]+)\s+(\d+)(?::\s*((?:[^{}]|\{[^{}]*\})*?))?\s*\}\}/g,La=[`expr`,`expr-c`,`point`,`plane`,`circle`,`self`,`figure`];function Ra(e,t,n=``){if(!La.includes(e))throw Error(`Unknown answer blank "{{${e}}}"`);let r={kind:e,points:Number(t),answer:n.trim()};if(r.kind===`circle`&&(r.options=r.answer.split(`|`).map(e=>{let t=e.trim();return t.startsWith(`*`)?{text:t.slice(1).trim(),correct:!0}:{text:t,correct:!1}}),r.options.filter(e=>e.correct).length!==1))throw Error(`Circle blank "${r.answer}" needs exactly one option marked with *`);return r}function za(e){return[...e.matchAll(Ia)].map(e=>Ra(e[1],e[2],e[3]))}function Ba(e){let t=[...e.matchAll(/\(([^()]*)\)/g)];if(!t.length)return null;try{return t.map(e=>e[1].split(`,`).map(e=>Ma(e)))}catch{return null}}var Va=(e,t)=>Math.abs(e-t)<=1e-6*Math.max(1,Math.abs(e),Math.abs(t));function Ha(e,t){if(e.length!==t.length)return!1;let n=[...t];for(let t of e){let e=n.findIndex(e=>e.length===t.length&&e.every((e,n)=>Va(e,t[n])));if(e===-1)return!1;n.splice(e,1)}return!0}function Ua(e,t){if(e.length!==t.length)return!1;let n=t.reduce((e,n,r)=>Math.abs(n)>Math.abs(t[e])?r:e,0),r=e[n]/t[n];return Number.isFinite(r)&&r!==0&&t.every((t,n)=>Va(e[n],r*t))}function Wa(e,t){switch(e.kind){case`expr`:case`expr-c`:return typeof t==`string`&&Fa(t,e.answer,e.kind===`expr-c`)===`correct`;case`point`:{let n=typeof t==`string`?Ba(t):null;return n!==null&&Ha(n,Ba(e.answer))}case`plane`:if(!Array.isArray(t))return!1;try{return Ua(t.map(Ma),e.answer.split(`,`).map(Ma))}catch{return!1}case`circle`:return typeof t==`number`&&e.options?.[t]?.correct===!0;case`self`:case`figure`:return!1}}function Ga(e,t){let{meta:n,blocks:r}=Yr(t);for(let e of r){if(e.kind!==`problem`&&e.kind!==`scratch`)throw Error(`Practice tests can only have problem and scratch blocks, not "${e.kind}"`);if(e.kind===`problem`&&!/^\d+$/.test(e.title))throw Error(`Problem title should be its number, not "${e.title}"`)}return{id:e,title:n.title??`Practice test`,exam:n.exam??``,minutes:Number(n.minutes??60),format:n.format===`multiple-choice`?`multiple-choice`:`exam`,note:n.note,parts:r}}var Ka=e=>e.parts.filter(e=>e.kind===`problem`),qa=/^review:\s*(.+)$/m;function Ja(e){let t=qa.exec(e.deeper??``);return t?t[1].split(`;`).map(e=>{let[,t,n]=/^\s*(\d{4}-\d{2}-\d{2})\s*(.*?)\s*$/.exec(e)??[];if(!t)throw Error(`Review entry "${e.trim()}" should start with a lecture date`);return n?{date:t,section:n}:{date:t}}):[]}function Ya(e){return(e.deeper??``).replace(qa,``).trim()}function Xa(e){return za(e.body).reduce((e,t)=>e+t.points,0)}function Za(e){return Ka(e).reduce((e,t)=>e+Xa(t),0)}var Qa=e=>`(${e} point${e===1?``:`s`})`;function $a(e,t){let n=`<span class="slot-result" data-result="${t}"></span>`,r=(e,n)=>`<input class="slot-input" data-slot="${t}" placeholder="${e}" aria-label="${n}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" />`;switch(e.kind){case`expr`:case`expr-c`:return`${r(``,`Answer`)}${n}`;case`point`:return`${r((e.answer.match(/\([^()]*\)/)?.[0].split(`,`).length??2)===3?`(x, y, z)`:`(x, y)`,`Point or points`)}${n}`;case`plane`:{let e=e=>`<input class="slot-input small" data-plane="${t}" aria-label="${e}" autocomplete="off" spellcheck="false" />`;return`<span class="plane" data-slot="${t}">${e(`coefficient of x`)}<var>x</var> + ${e(`coefficient of y`)}<var>y</var> + ${e(`coefficient of z`)}<var>z</var> = ${e(`right-hand side`)}</span>${n}`}case`circle`:return`<span class="circle-row" data-slot="${t}" role="group" aria-label="Circle one">${e.options.map((e,t)=>`<button type="button" class="circle-option" data-option="${t}">${N(e.text,!0)}</button>`).join(``)}</span>${n}`;case`self`:return`<div class="self-work" data-slot="${t}" data-points="${e.points}">
          <textarea aria-label="Your work" placeholder="Show your work here. After you submit, compare it with the solution and grade yourself."></textarea>
          <div class="self-grade" hidden>
            Compare with the solution below. Did you get it?
            <button type="button" data-award="${e.points}">Yes (+${e.points})</button>
            <button type="button" data-award="0">Not quite</button>
          </div>
        </div>`;case`figure`:return`<div class="figure">${mr(e.answer)}</div>`}}function eo(e,t){let n=[];return{html:N(e.replace(Ia,(e,r,i,a)=>(n.push($a(Ra(r,i,a),t+n.length)),`EXAMSLOT${n.length-1}END`))).replace(/<p>(EXAMSLOT\d+END)<\/p>/g,`$1`).replace(/EXAMSLOT(\d+)END/g,(e,t)=>n[Number(t)]),count:n.length}}function to(e,t){let n=0,r=e.parts.map(e=>{if(e.kind===`scratch`)return`<div class="scratch"><span>Scratch Space</span></div>`;let{html:r,count:i}=eo(e.body,n);n+=i;let a=Ja(e).map(e=>`<li>${t(e)}</li>`).join(``);return`<section class="problem" id="problem-${e.title}" data-problem="${e.title}">
          <div class="problem-head"><span class="problem-number">${e.title}.</span><span class="problem-points">${Qa(Xa(e))}</span></div>
          ${r}
          <details class="solution" hidden>
            <summary>Solution and explanation</summary>
            ${N(Ya(e))}
            ${a?`<div class="review"><div class="label">Review</div><ul>${a}</ul></div>`:``}
          </details>
        </section>`}).join(``),i=Ka(e).map(e=>`<tr><td>${e.title}</td><td>${Xa(e)}</td><td class="score-cell" data-score-for="${e.title}"></td></tr>`).join(``);return`<article class="practice-test" data-minutes="${e.minutes}">
      <header class="exam-cover">
        <h1>${M(e.title)}</h1>
        <p class="exam-note">${e.note?M(e.note):e.format===`multiple-choice`?`Multiple choice, concepts only: no computing or writing, so no scratch paper needed. Not an official exam.`:`Original practice problems in the format of past Math 241 midterms. Not an official exam.`}</p>
        <div class="cover-card">
        <p class="name-line">Name: <span class="blank-line"></span> NetID: <span class="blank-line short"></span></p>
        <ul class="instructions">
          <li>Closed book and closed notes. No calculators or other devices.</li>
          <li>You have ${e.minutes} minutes.</li>
          ${e.format===`multiple-choice`?`<li>Every question is multiple choice: tap one option to circle it.</li>`:`<li>Put each answer in its blank. Where there are choices, circle one.</li>
          <li>Type math like <code>2pi</code>, <code>x^2 y + 3x</code>, <code>sqrt(17)</code>, or points like <code>(3, 1)</code>.</li>`}
          <li>Nothing is graded until you submit, just like the real exam.</li>
        </ul>
        <table class="points-table">
          <thead><tr><th>Problem</th><th>Points</th><th>Score</th></tr></thead>
          <tbody>${i}</tbody>
          <tfoot><tr><th>Total</th><th>${Za(e)}</th><th class="score-total"></th></tr></tfoot>
        </table>
        </div>
        <div class="review-plan" aria-live="polite" hidden></div>
        <div class="exam-tools">
          <button type="button" class="tool" data-action="timer">Start ${e.minutes}-minute timer</button>
          <button type="button" class="tool" data-action="print">Print</button>
        </div>
      </header>
      ${r}
      <div class="submit-area">
        <button type="button" class="submit-test">Submit test</button>
        <p class="final-score" aria-live="polite"></p>
      </div>
    </article>
    <div class="timer" hidden aria-live="off"></div>`}function no(e){return Ka(e).flatMap(e=>za(e.body))}var F=null,ro=()=>``,io,ao=!1,oo=new Map;function so(e){return e.replace(/sqrt\(([^()]*)\)/g,`√($1)`).replace(/pi/g,`π`).replace(/\^2/g,`²`).replace(/\*/g,`·`)}function co(){window.clearInterval(io),io=void 0,document.querySelector(`.timer`)?.setAttribute(`hidden`,``)}function lo(e,t){co(),F=e,t&&(ro=t),ao=!1,oo.clear()}function uo(e){let t=document.querySelector(`.timer`);if(io!==void 0){co(),e.textContent=`Start ${F.minutes}-minute timer`;return}let n=Date.now()+F.minutes*6e4,r=()=>{let e=Math.max(0,Math.round((n-Date.now())/1e3));t.textContent=e?`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)} left`:`Time's up! Finish your answer and submit.`,t.classList.toggle(`done`,e===0),e||window.clearInterval(io)};t.hidden=!1,r(),io=window.setInterval(r,1e3),e.textContent=`Stop timer`}function fo(e,t){if(e.kind===`circle`){let e=document.querySelector(`.circle-row[data-slot="${t}"] .circle-option.chosen`);return e?Number(e.dataset.option):-1}return e.kind===`plane`?[...document.querySelectorAll(`[data-plane="${t}"]`)].map(e=>e.value):document.querySelector(`.slot-input[data-slot="${t}"]`)?.value??``}function po(e,t,n){let r=document.querySelector(`[data-result="${t}"]`);if(r){if(r.classList.add(n?`right`:`wrong`),n)r.textContent=`✓`;else if(e.kind===`circle`){r.textContent=`✗`;let n=e.options.findIndex(e=>e.correct);document.querySelector(`.circle-row[data-slot="${t}"] [data-option="${n}"]`)?.classList.add(`answer`)}else if(e.kind===`plane`){let[t,n,i,a]=e.answer.split(`,`).map(e=>e.trim());r.textContent=`✗ Answer: ${t}x + ${n}y + ${i}z = ${a}`.replace(/\+ -/g,`− `)}else r.textContent=`✗ Answer: ${so(e.answer)}`}}function mo(){let e=F,t=0;for(let n of Ka(e)){let e=oo.get(n.title)??0;t+=e;let r=document.querySelector(`[data-score-for="${n.title}"]`);r&&(r.textContent=String(e))}let n=no(e).reduce((e,t)=>e+t.points,0),r=document.querySelectorAll(`.self-grade:not([hidden])`).length,i=r?` (grade your ${r} show-your-work part${r===1?``:`s`} to finish)`:``;document.querySelector(`.score-total`).textContent=String(t),document.querySelector(`.final-score`).textContent=`Score: ${t} / ${n}${i}`,ho(r>0),document.dispatchEvent(new CustomEvent(`test-scored`,{detail:{id:e.id,title:e.title,score:t,possible:n}}))}function ho(e){let t=document.querySelector(`.review-plan`);if(!t||!F)return;let n=Ka(F).filter(e=>(oo.get(e.title)??0)<Xa(e));if(t.hidden=!1,!n.length){t.innerHTML=`<p class="perfect">100%. Nothing to review: you got every problem.</p>`;return}let r=new Map;for(let e of n)for(let t of Ja(e)){let n=`${t.date}|${t.section??``}`,i=r.get(n)??{target:t,problems:[]};i.problems.push(e.title),r.set(n,i)}let i=[...r.values()].sort((e,t)=>e.target.date.localeCompare(t.target.date)).map(({target:e,problems:t})=>{let n=t.length===1?`problem ${t[0]}`:`problems ${t.join(`, `)}`;return`<li>${ro(e)} <span class="for-problems">(${n})</span></li>`}).join(``),a=e?` Show-your-work parts you haven't graded yet are counted as missed for now.`:``;t.innerHTML=`<h2>What to review</h2>
    <p>You missed points on ${n.length===1?`problem`:`problems`} ${n.map(e=>e.title).join(`, `)}. These lecture sections cover them. Each opens in a new tab with the part to relearn highlighted.${a}</p>
    <ul>${i}</ul>`}function go(e){if(ao||!F)return;ao=!0,co(),e.disabled=!0,e.textContent=`Submitted`;let t=0;for(let e of Ka(F)){let n=0,r=document.querySelector(`[data-problem="${e.title}"]`);for(let i of no({...F,parts:[e]})){if(i.kind===`self`)r.querySelector(`.self-work[data-slot="${t}"] .self-grade`).hidden=!1;else if(i.kind!==`figure`){let e=Wa(i,fo(i,t));e&&(n+=i.points),po(i,t,e)}t++}oo.set(e.title,n);let i=r.querySelector(`.solution`);i.hidden=!1}document.querySelectorAll(`.practice-test input, .practice-test textarea`).forEach(e=>{e.readOnly=!0}),document.querySelector(`.practice-test`).classList.add(`submitted`),mo(),document.querySelector(`.exam-cover`).scrollIntoView({behavior:`smooth`})}function _o(e){let t=e.closest(`.self-grade`),n=e.closest(`[data-problem]`).dataset.problem;oo.set(n,(oo.get(n)??0)+Number(e.dataset.award)),t.hidden=!0,t.insertAdjacentHTML(`afterend`,`<p class="self-result ${Number(e.dataset.award)?`right`:`wrong`}">${Number(e.dataset.award)?`✓ +${e.dataset.award}`:`✗ 0 points`}</p>`),mo()}function vo(){document.addEventListener(`click`,e=>{if(!F)return;let t=e.target,n=t.closest(`.circle-option`);if(n&&!ao){let e=n.closest(`.circle-row`),t=n.classList.contains(`chosen`);e.querySelectorAll(`.circle-option`).forEach(e=>{e.classList.remove(`chosen`),e.setAttribute(`aria-pressed`,`false`)}),t||(n.classList.add(`chosen`),n.setAttribute(`aria-pressed`,`true`));return}let r=t.closest(`[data-action]`);r?.dataset.action===`timer`?uo(r):r?.dataset.action===`print`&&window.print();let i=t.closest(`.submit-test`);i&&go(i);let a=t.closest(`[data-award]`);a&&_o(a)})}var yo=2;function bo(e){return e.closest(`.check`)}function xo(e,t,n){let r=e.querySelector(`.feedback`);r.textContent=t,r.className=`feedback ${n}`}function So(e){e.classList.add(`solved`),xo(e,`Correct!`,`right`);let t=e.querySelector(`details.answer`);t&&(t.open=!0,t.querySelector(`summary`).textContent=`Explanation`),e.querySelectorAll(`.choice, .check-choices, .typed-answer button`).forEach(e=>{e.disabled=!0}),e.dispatchEvent(new CustomEvent(`check-solved`,{bubbles:!0}))}function Co(e,t=`✓ You solved this before. Try it again if you like.`){e.classList.add(`solved-before`),xo(e,t,`right`)}function wo(e){let t=Number(e.dataset.wrongTries??0)+1;e.dataset.wrongTries=String(t),xo(e,`Not quite. Try again.${t>=yo?` Stuck? Tap Show answer.`:``}`,`wrong`),e.dispatchEvent(new CustomEvent(`check-wrong`,{bubbles:!0}))}function To(e){let t=e.parentElement?.querySelector(`.why`);t&&(t.hidden=!1)}function Eo(e){let t=bo(e);e.closest(`.choices`).dataset.multiple===`true`?(e.classList.toggle(`selected`),e.setAttribute(`aria-pressed`,String(e.classList.contains(`selected`)))):e.dataset.correct===`true`?(e.classList.add(`right`),So(t)):(e.classList.add(`wrong`),e.disabled=!0,To(e),wo(t))}function Do(e){let t=bo(e),n=[...t.querySelectorAll(`.choice`)];if(!n.some(e=>e.classList.contains(`selected`))){xo(t,`Select at least one choice first.`,`info`);return}let r=n.filter(e=>e.classList.contains(`selected`)!==(e.dataset.correct===`true`));r.length?(r.forEach(To),wo(t)):(n.filter(e=>e.dataset.correct===`true`).forEach(e=>e.classList.add(`right`)),So(t))}function Oo(e){let t=bo(e),n=e.querySelector(`input`);if(!n.value.trim()){xo(t,`Type an answer first.`,`info`);return}let r=Fa(n.value,e.dataset.expected,e.dataset.upToConstant===`true`);r===`correct`?(n.readOnly=!0,So(t)):r===`unreadable`?xo(t,`Couldn't read that. Try something like 2pi or x^2*y + x.`,`info`):wo(t)}function ko(){document.addEventListener(`click`,e=>{let t=e.target,n=t.closest(`.choice`);if(n&&!n.disabled){Eo(n);return}let r=t.closest(`.check-choices`);r&&!r.disabled&&Do(r)}),document.addEventListener(`submit`,e=>{let t=e.target.closest(`.typed-answer`);t&&(e.preventDefault(),Oo(t))})}function Ao(e){let t=/^\/lecture\/([\d-]+)(?:\/([\w-]+)(?:\/(found|resume))?)?$/.exec(e);if(t){let[,e,n,r]=t;return n?r?{kind:`lecture`,date:e,section:n,via:r===`found`?`search`:`resume`}:{kind:`lecture`,date:e,section:n}:{kind:`lecture`,date:e}}let n=/^\/search(?:\/(.*))?$/.exec(e);if(n){let e=n[1]??``;try{e=decodeURIComponent(e)}catch{}return{kind:`search`,query:e}}let r=/^\/(exam|practice|review|formulas|cards|mock)\/([\w-]+)$/.exec(e);if(r){let[,e,t]=r;return e===`practice`?{kind:e,id:t}:{kind:e,slug:t}}if(e===`/progress`)return{kind:`progress`};if(e===`/daily`)return{kind:`daily`};if(e===`/saved`)return{kind:`saved`};if(e===`/mistakes`)return{kind:`mistakes`};let i=/^\/map(?:\/([\w-]+))?$/.exec(e);return i?i[1]?{kind:`map`,id:i[1]}:{kind:`map`}:e===`/`||e===``?{kind:`home`}:null}function jo(e,t,n){let r=e.replace(/^#/,``)||`/`,[,i=``,a=``]=/^\/([^/]*)(.*)$/.exec(r)??[];if(t.includes(i)){let e=Ao(a);return e?{kind:`page`,courseId:i,page:e}:{kind:`redirect`,hash:`#/${i}/`}}return i!==``&&Ao(r)?{kind:`redirect`,hash:`#/${n}${r}`}:t.length>1?{kind:`picker`}:{kind:`redirect`,hash:`#/${t[0]??n}/`}}function Mo(e,t){return e.replace(/href="#\/(?=(?:lecture|exam|practice|review)\/|progress")/g,`href="#/${t}/`)}var No=[`recap`],Po={question:`Today`,check:`Check yourself`,summary:`Summary`,example:`Example`,theorem:`Theorem`,figure:`Figure`};function Fo(e){return e.replace(/\$\$([\s\S]+?)\$\$/g,(e,t)=>` ${je(t)}. `).replace(/\$([^$\n]+?)\$/g,(e,t)=>je(t)).replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g,`$1`).replace(/\[([^\]]+)\]\([^)]*\)/g,`$1`).replace(/^\s*(>>>|<<<|\?\?\?)\s*/gm,` `).replace(/^\s*(answer(-up-to-constant)?|why):\s*/gim,` `).replace(/^\s*-\s*\[[ x]\]\s*/gim,` `).replace(/[*_`]+/g,``).replace(/[#|]+/g,` `).replace(/\s+/g,` `).replace(/ ([,.;:!?)])/g,`$1`).replace(/([.,;:!?])\.+/g,`$1`).trim()}function Io(e){let t=(e.choices??[]).map(e=>`${e.text} ${e.why??``}`).join(` `);return[e.title,e.body,e.answer??``,t,e.deeper??``].join(`
`)}function Lo(e){return e.kind===`check`?e.body:[e.body,e.deeper??``].join(`
`)}function Ro(e,t,n){return n.blocks.filter(e=>!No.includes(e.kind)).map(n=>{let r=Io(n),i=n.title?Fo(n.title):Po[n.kind]??`Part`,a=Fo(Lo(n));return{lectureDate:e,lectureTitle:t,partTitle:i,slug:n.title?Ur(n.title):null,text:a,haystack:`${i} ${a} ${r}`.toLowerCase(),titleLower:i.toLowerCase()}})}var zo=e=>e.toLowerCase().split(/\s+/).filter(Boolean),Bo=(e,t)=>e.split(t).length-1,Vo=70;function Ho(e,t){let n=e.toLowerCase(),r=t.map(e=>({word:e,at:n.indexOf(e)})).find(({at:e})=>e>=0);if(!r)return{before:``,match:``,after:e.slice(0,140)+(e.length>140?`…`:``)};let i=Math.max(0,r.at-Vo),a=Math.min(e.length,r.at+r.word.length+Vo),o=i===0?0:e.indexOf(` `,i)+1||i,s=e.lastIndexOf(` `,a),c=a===e.length||s<=r.at+r.word.length?a:s;return{before:(o>0?`…`:``)+e.slice(o,r.at),match:e.slice(r.at,r.at+r.word.length),after:e.slice(r.at+r.word.length,c)+(c<e.length?`…`:``)}}function Uo(e,t){let n=zo(t);if(!n.length)return[];let r=n.join(` `);return e.filter(e=>n.every(t=>e.haystack.includes(t))).map(e=>({part:e,score:(e.titleLower.includes(r)?100:0)+n.filter(t=>e.titleLower.includes(t)).length*10+n.reduce((t,n)=>t+Math.min(Bo(e.haystack,n),10),0)})).sort((e,t)=>t.score-e.score||e.part.lectureDate.localeCompare(t.part.lectureDate)).map(({part:e})=>({part:e,snippet:Ho(e.text,[r,...n])}))}var Wo=[.85,1,1.15,1.3,1.5],Go=`text-size`;function Ko(e){try{let t=e.getItem(Go),n=Number(t);return t!==null&&Number.isInteger(n)&&n>=0&&n<Wo.length?n:1}catch{return 1}}function qo(e,t){return Math.min(Wo.length-1,Math.max(0,e+t))}function Jo(e,t,n){document.documentElement.style.setProperty(`--text-scale`,String(Wo[e])),t.disabled=e===0,n.disabled=e===Wo.length-1;let r=`${Math.round(Wo[e]*100)}%`;t.title=`Smaller text (now ${r})`,n.title=`Larger text (now ${r})`}function Yo(e,t,n){let r=Ko(n);Jo(r,e,t);let i=i=>{r=qo(r,i);try{n.setItem(Go,String(r))}catch{}Jo(r,e,t)};e.addEventListener(`click`,()=>i(-1)),t.addEventListener(`click`,()=>i(1))}var Xo=`theme`;function Zo(e){try{return e.getItem(`theme`)===`dark`?`dark`:`light`}catch{return`light`}}function Qo(e,t){try{e.setItem(Xo,t)}catch{}}function $o(e){return e===`dark`?`light`:`dark`}function es(e){return e===`dark`?`Light mode`:`Dark mode`}function ts(e,t){document.documentElement.dataset.theme=e,t.textContent=es(e),t.setAttribute(`aria-pressed`,String(e===`dark`))}function ns(e,t){let n=Zo(t);ts(n,e),e.addEventListener(`click`,()=>{n=$o(n),Qo(t,n),ts(n,e)})}var rs=`modulepreload`,is=function(e,t){return new URL(e,t).href},as={},os=function(e){return e.pathname.endsWith(`.css`)},ss=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},I=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=is(t,n);let r=s(t),i=os(r);return ss(as,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:rs,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{t.addEventListener(`load`,e),t.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${r}`)))})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};ns(document.querySelector(`#theme-toggle`),localStorage),Yo(document.querySelector(`#text-smaller`),document.querySelector(`#text-larger`),localStorage);function cs(){try{return window.localStorage}catch{let e=new Map;return{getItem:t=>e.get(t)??null,setItem:(t,n)=>void e.set(t,n),removeItem:t=>void e.delete(t)}}}var L=cs();function ls(e){let t=new Map;for(let[n,r]of Object.entries(e)){let e=n.split(`/`),i=e[2],a=e.at(-1).replace(/\.md$/,``);t.set(i,(t.get(i)??new Map).set(a,r))}return t}var us=ls(Object.assign({"../lessons/math241/2026-08-24.md":()=>I(()=>import(`./2026-08-24-IoirbZrq.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-08-26.md":()=>I(()=>import(`./2026-08-26-DH74bTqK.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-08-28.md":()=>I(()=>import(`./2026-08-28-DHo4LA6K.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-08-31.md":()=>I(()=>import(`./2026-08-31-De2diNHF.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-09-02.md":()=>I(()=>import(`./2026-09-02-luXtXlKZ.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-09-04.md":()=>I(()=>import(`./2026-09-04-CzismJMi.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-09-09.md":()=>I(()=>import(`./2026-09-09-mHVWJXZ1.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-09-11.md":()=>I(()=>import(`./2026-09-11-C0nrJaPd.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-09-14.md":()=>I(()=>import(`./2026-09-14-BHN5UHRO.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-09-16.md":()=>I(()=>import(`./2026-09-16-CEAUgwW1.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-09-18.md":()=>I(()=>import(`./2026-09-18-D90ZXew3.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-09-21.md":()=>I(()=>import(`./2026-09-21-Gwk8MHsr.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-09-25.md":()=>I(()=>import(`./2026-09-25-B67unpGZ.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-09-28.md":()=>I(()=>import(`./2026-09-28-CEaDIPoU.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-09-30.md":()=>I(()=>import(`./2026-09-30-BZQdXffZ.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-10-02.md":()=>I(()=>import(`./2026-10-02-ow0Vil-4.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-10-05.md":()=>I(()=>import(`./2026-10-05-Cw6tGPi8.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-10-07.md":()=>I(()=>import(`./2026-10-07-B9Qv5UUQ.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-10-09.md":()=>I(()=>import(`./2026-10-09-Bl5Lj4H2.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-10-12.md":()=>I(()=>import(`./2026-10-12-Bx5GxVXm.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-10-14.md":()=>I(()=>import(`./2026-10-14-C-OBgCEK.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-10-16.md":()=>I(()=>import(`./2026-10-16-V9wotS0y.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-10-19.md":()=>I(()=>import(`./2026-10-19-D9fCF-Yf.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-10-23.md":()=>I(()=>import(`./2026-10-23-t6Su_OW0.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-10-26.md":()=>I(()=>import(`./2026-10-26-B6vVm2La.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-10-28.md":()=>I(()=>import(`./2026-10-28-DcFFUk_n.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-10-30.md":()=>I(()=>import(`./2026-10-30-BciJqEW0.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-11-02.md":()=>I(()=>import(`./2026-11-02-DwXzWzTI.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-11-04.md":()=>I(()=>import(`./2026-11-04-DRL_Vms8.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-11-06.md":()=>I(()=>import(`./2026-11-06-D4f8Dd10.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-11-09.md":()=>I(()=>import(`./2026-11-09-6uYd4kBS.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-11-11.md":()=>I(()=>import(`./2026-11-11-TzS0MCwQ.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-11-13.md":()=>I(()=>import(`./2026-11-13-DWr-MbnU.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-11-16.md":()=>I(()=>import(`./2026-11-16-h9ytvBT2.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-11-30.md":()=>I(()=>import(`./2026-11-30-DIIMcfxF.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-12-02.md":()=>I(()=>import(`./2026-12-02-B5SKNLjy.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-12-04.md":()=>I(()=>import(`./2026-12-04-B8w7FZ7l.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-12-07.md":()=>I(()=>import(`./2026-12-07-DyQL9vqG.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/2026-12-09.md":()=>I(()=>import(`./2026-12-09-BR23tLHo.js`).then(e=>e.default),[],import.meta.url),"../lessons/probability/2026-11-20.md":()=>I(()=>import(`./2026-11-20-CyA6WzBr.js`).then(e=>e.default),[],import.meta.url),"../lessons/probability/2026-11-23.md":()=>I(()=>import(`./2026-11-23-d_Ng7g5k.js`).then(e=>e.default),[],import.meta.url),"../lessons/probability/2026-11-25.md":()=>I(()=>import(`./2026-11-25-CE5gS0cq.js`).then(e=>e.default),[],import.meta.url),"../lessons/probability/2026-11-30.md":()=>I(()=>import(`./2026-11-30-D17u303E.js`).then(e=>e.default),[],import.meta.url),"../lessons/probability/2026-12-02.md":()=>I(()=>import(`./2026-12-02-DoF6i6To.js`).then(e=>e.default),[],import.meta.url),"../lessons/probability/2026-12-04.md":()=>I(()=>import(`./2026-12-04-CCEnWAgn.js`).then(e=>e.default),[],import.meta.url),"../lessons/probability/2026-12-07.md":()=>I(()=>import(`./2026-12-07-D-QI8D91.js`).then(e=>e.default),[],import.meta.url),"../lessons/probability/2026-12-09.md":()=>I(()=>import(`./2026-12-09-Im9FSPNy.js`).then(e=>e.default),[],import.meta.url),"../lessons/probability/2026-12-11.md":()=>I(()=>import(`./2026-12-11-CiQGkCk9.js`).then(e=>e.default),[],import.meta.url),"../lessons/probability/2026-12-14.md":()=>I(()=>import(`./2026-12-14-DYZHpT4L.js`).then(e=>e.default),[],import.meta.url)})),ds=ls(Object.assign({"../lessons/math241/reviews/midterm-2.md":()=>I(()=>import(`./midterm-2-OCFGpkWy.js`).then(e=>e.default),[],import.meta.url),"../lessons/math241/reviews/midterm-3.md":()=>I(()=>import(`./midterm-3-1SQFJNZ6.js`).then(e=>e.default),[],import.meta.url)})),fs=ls(Object.assign({"../exams/math241/final-concepts.md":()=>I(()=>import(`./final-concepts-BM9l12yS.js`).then(e=>e.default),[],import.meta.url),"../exams/math241/final-practice-1.md":()=>I(()=>import(`./final-practice-1-KsdrplUu.js`).then(e=>e.default),[],import.meta.url),"../exams/math241/final-practice-2.md":()=>I(()=>import(`./final-practice-2-Bm9Wg_FS.js`).then(e=>e.default),[],import.meta.url),"../exams/math241/final-practice-3.md":()=>I(()=>import(`./final-practice-3-Bqfkudj2.js`).then(e=>e.default),[],import.meta.url),"../exams/math241/midterm-1-practice-1.md":()=>I(()=>import(`./midterm-1-practice-1-B_FktS7N.js`).then(e=>e.default),[],import.meta.url),"../exams/math241/midterm-2-concepts.md":()=>I(()=>import(`./midterm-2-concepts-DR_RrldB.js`).then(e=>e.default),[],import.meta.url),"../exams/math241/midterm-2-practice-1.md":()=>I(()=>import(`./midterm-2-practice-1-DVZclXYc.js`).then(e=>e.default),[],import.meta.url),"../exams/math241/midterm-2-practice-2.md":()=>I(()=>import(`./midterm-2-practice-2-78AF3hdD.js`).then(e=>e.default),[],import.meta.url),"../exams/math241/midterm-2-practice-3.md":()=>I(()=>import(`./midterm-2-practice-3-jA8a9ASC.js`).then(e=>e.default),[],import.meta.url),"../exams/math241/midterm-3-practice-1.md":()=>I(()=>import(`./midterm-3-practice-1-BDVQJr9f.js`).then(e=>e.default),[],import.meta.url),"../exams/math241/midterm-3-practice-2.md":()=>I(()=>import(`./midterm-3-practice-2-DTUsBC3s.js`).then(e=>e.default),[],import.meta.url),"../exams/probability/final-concepts.md":()=>I(()=>import(`./final-concepts-wep8vyiB.js`).then(e=>e.default),[],import.meta.url),"../exams/probability/final-practice-1.md":()=>I(()=>import(`./final-practice-1-DZk8PgSU.js`).then(e=>e.default),[],import.meta.url),"../exams/probability/final-practice-2.md":()=>I(()=>import(`./final-practice-2-BOUY_8SS.js`).then(e=>e.default),[],import.meta.url)})),ps=Object.assign({"../data/glossary-math241.md":t,"../data/glossary-probability.md":n}),ms=`last-course`,R=ba(`math241`)??ya[0],z=[],B=[],V=new Map,hs=new Map,gs=new Map,H=new Map,U=c(L),_s=()=>i(R.id,_a),W=Bi(L),vs=ca(L),G=Qi(L),ys=()=>Ji(R.id,_a),bs=()=>na(R.id,_a),xs=()=>Pi(R.id,_a),K=Se(L),Ss=()=>le(R.id,_a);function Cs(e){R=e,z=e.lectures,B=e.exams,V=us.get(e.id)??new Map,hs=ds.get(e.id)??new Map,gs=fs.get(e.id)??new Map;let t=ps[`../data/glossary-${e.id}.md`]??``;H=new Map(Zr(t).map(e=>[e.id,e])),U=c(L,_s()),K=Se(L,Ss()),W=Bi(L,xs()),vs=ca(L,bs()),G=Qi(L,ys());try{L.setItem(ms,e.id)}catch{}}var q=e=>`#/${R.id}${e}`;function ws(){let e=e=>V.has(e.date);return{progress:U,writtenLectures:z.filter(e).map(e=>e.date),exams:Sa(B).map(t=>({name:t.name,lectureDates:xa(z,t).filter(e).map(e=>e.date)}))}}function Ts(e){return ee(e,v(ws())).map(e=>`${e.icon} Badge unlocked: <strong>${M(e.title)}</strong>`)}var Es=null,J=0,Ds=`Check your internet connection, then refresh the page.`;async function Os(e){return(await Promise.all([...gs].map(async([t,n])=>{try{let r=Ga(t,await n());return r.exam===e.name?r:null}catch{return null}}))).filter(e=>e!==null)}var Y=document.querySelector(`#app`),X=null;function Z(e){return new Date(`${e}T12:00:00`).toLocaleDateString(`en-US`,{weekday:`short`,month:`short`,day:`numeric`})}function ks(e){return e.length?`${R.sectionLabel} §${e.join(`, §`)}`:`No textbook section`}var As=()=>pe(new Date);function js(){let e=B.find(e=>e.date>=As());return e?`<p class="banner">${M(e.name)}: ${Z(e.date)}</p>`:``}function Ms(e){return Sa(B).filter(t=>!Ca(t,B)&&xa([e],t).length).map(e=>`<span class="badge">${M(e.name)}</span>`).join(``)}function Ns(e){let t=m(U,e.date);return t.done?`<span class="progress-mark done">✓ Done</span>`:t.total===null?``:`<span class="progress-mark">${t.solved} of ${t.total} checks</span>`}function Ps(e){let t=V.has(e.date),n=`<span class="date">${Z(e.date)} ${Ms(e)}${t?Ns(e):``}</span>
    <span class="title">${M(e.title)}</span>
    <span class="sections">${ks(e.sections)}${t?``:` · not written yet`}</span>`;return t?`<li><a class="lecture ready" href="${q(`/lecture/${e.date}`)}">${n}</a></li>`:`<li><div class="lecture">${n}</div></li>`}function Fs(e){let t=(e,t,n)=>`<a class="chip${n?` active`:``}" href="${t}"${n?` aria-current="page"`:``}>${M(e)}</a>`,n=Sa(B).map(n=>t(n.name,q(`/exam/${P(n)}`),e===n)),r=t(`Progress`,q(`/progress`),e===`progress`),i=t(W.length?`☆ Saved (${W.length})`:`☆ Saved`,q(`/saved`),e===`saved`),a=t(G.length?`Mistakes (${G.length})`:`Mistakes`,q(`/mistakes`),e===`mistakes`),o=t(`Concept map`,q(`/map`),e===`map`);return`<nav class="filters">${t(`All lectures`,q(`/`),e===null)}${n.join(``)}${r}${i}${a}${o}</nav>`}function Is(e=``){return`<form class="search-form" role="search">
      <input type="search" name="q" value="${M(e)}" placeholder="Search the lectures, like Jacobian" aria-label="Search the lectures" autocomplete="off">
      <button type="submit">Search</button>
    </form>`}function Ls(e,t=``){return`<header>
      ${ya.length>1?`<a class="back" href="#/">← All courses</a>`:``}
      <h1>${M(R.name)}</h1>
      <p class="lede">Lectures you can read instead of sitting in class: the big idea, worked examples, and questions to check yourself. Tap a lecture to start.</p>
      ${js()}
    </header>
    ${Fs(e)}
    ${Is(t)}`}function Rs(){let e=z.filter(e=>V.has(e.date)),t=z.filter(e=>!V.has(e.date)),n=e.length?`<ul class="lectures">${e.map(Ps).join(``)}</ul>`:`<p class="empty">No lectures are written yet.</p>`;Y.innerHTML=`
    ${Ls(null)}
    ${Hs()}
    ${Us()}
    <h2>Ready to read</h2>
    ${n}
    <details class="later">
      <summary>Not written yet (${t.length})</summary>
      <ul class="lectures">${t.map(Ps).join(``)}</ul>
    </details>
    ${nc()}`,document.title=`Lecture Tutor`}async function zs(e){let t=xa(z,e),n=t.filter(e=>V.has(e.date)).length,r=e.coverageNote?` (${M(e.coverageNote)})`:``,i=J;Y.innerHTML=`
    ${Ls(e)}
    <h2>On ${M(e.name)} · ${Z(e.date)}</h2>
    <p class="coverage">Covers ${R.sectionLabel} §${(e.covers??[]).join(`, §`)}${r}. ${n} of ${t.length} lectures written so far.</p>
    ${hs.has(P(e))?`<h2>Review</h2>
           <ul class="lectures"><li><a class="lecture ready review" href="${q(`/review/${P(e)}`)}">
             <span class="title">${M(e.name)} review lecture</span>
             <span class="sections">Every unit on the exam: key formulas, which method to use, quick questions, and a cheat sheet</span>
           </a></li></ul>`:``}
    <h2>Formula sheet and vocabulary</h2>
    <ul class="lectures"><li><a class="lecture ready formulas-link" href="${q(`/formulas/${P(e)}`)}">
      <span class="title">${M(e.name)} formula sheet</span>
      <span class="sections">Every lecture's key formulas on one page, to skim before the exam</span>
    </a></li>${oc(e)}</ul>
    ${n?`<h2>Endless practice</h2>
           <ul class="lectures"><li><a class="lecture ready mock-link" href="${q(`/mock/${P(e)}`)}">
             <span class="title">${M(e.name)}: endless mock final</span>
             <span class="sections">One random check question at a time from every lecture on the exam, for as long as you like. Shows your weakest topics.</span>
           </a></li></ul>`:``}
    <div id="practice-tests">${gs.size?`<p class="loading">Loading practice tests…</p>`:``}</div>
    <h2>Lectures</h2>
    <ul class="lectures">${t.map(Ps).join(``)}</ul>`,document.title=`${e.name} · Lecture Tutor`;let a=await Os(e),o=document.querySelector(`#practice-tests`);i===J&&o&&(o.innerHTML=a.length?`<h2>Practice tests</h2>
       <ul class="lectures">${a.map(e=>`<li><a class="lecture ready test" href="${q(`/practice/${e.id}`)}">
              <span class="title">${M(e.title)}</span>
              <span class="sections">${Za(e)} points · ${e.minutes} minutes · ${e.format===`multiple-choice`?`multiple choice · no scratch paper needed`:`formatted like past midterms`}${Vc(e.id)}</span>
            </a></li>`).join(``)}</ul>`:``)}function Bs(){return he(U.solved).filter(e=>{let{lectureDate:t,index:n}=de(e),r=U.checkCounts[t];return V.has(t)&&r!==void 0&&n<r})}function Vs(){let e=_e(K,Bs(),As());return Ce(L,K,Ss()),e}function Hs(){let e=Gi(L,Ui(R.id,_a));return!e||!V.has(e.lectureDate)?``:`<h2>Continue reading</h2>
    <ul class="lectures"><li><a class="lecture ready continue" href="${e.partSlug?q(`/lecture/${e.lectureDate}/${e.partSlug}/resume`):q(`/lecture/${e.lectureDate}`)}">
      <span class="date">${Z(e.lectureDate)}</span>
      <span class="title">${M(e.lectureTitle)}</span>
      <span class="sections">${e.partTitle?`You were at: ${M(e.partTitle)}`:`Pick up from the start`}</span>
    </a></li></ul>`}function Us(){if(!Bs().length)return``;let{keys:e,done:t}=Vs(),n=e.length?t.length>=e.length?`✓ Done for today: ${t.length} of ${e.length}`:`${t.length} of ${e.length} done today`:`Nothing due today. Come back tomorrow.`;return`<h2>Daily review</h2>
    <ul class="lectures"><li><a class="lecture ready daily" href="${q(`/daily`)}">
      <span class="title">Today's review questions</span>
      <span class="sections">Questions you solved before, so they stay fresh · ${n}</span>
    </a></li></ul>`}async function Ws(){let e=J,t=`<a class="back" href="${q(`/`)}">← All lectures</a>`,n=`<header><h1>Daily review</h1>
    <p class="intro">Check questions you solved before, from lectures you've read. A question you get right on the first try comes back later and later; one you miss (or show the answer for) comes back tomorrow.</p></header>`;document.title=`Daily review · Lecture Tutor`;let{keys:r,done:i}=Vs();if(!r.length){Y.innerHTML=`${t}${n}<p class="empty">${Bs().length?`Nothing is due today. Come back tomorrow.`:`Solve some check questions in the lectures first. They'll come back here for review.`}</p>`;return}mc(`review questions`,t);let a=await Gs(r,e,`Today's review`);a!==null&&(Y.innerHTML=`${t}${n}<article class="daily">${a}</article>
    <p class="lecture-progress daily-progress" aria-live="polite"></p>${t}`,Y.querySelectorAll(`.daily-item`).forEach(e=>{let t=e.querySelector(`.check`);t.dataset.reviewKey=e.dataset.questionKey,i.includes(e.dataset.questionKey)&&Co(t,`✓ Done today. Try it again if you like.`)}),Xs())}async function Gs(e,t,n,r=!0){let i=new Map;try{let t=[...new Set(e.map(e=>de(e).lectureDate))].filter(e=>V.has(e));await Promise.all(t.map(async e=>{let t=Yr(await V.get(e)());i.set(e,t.blocks.filter(e=>e.kind===`check`))}))}catch{return t===J&&Q(`${n} couldn't be loaded`,Ds),null}return t===J?Mo(e.map((t,n)=>{let{lectureDate:a,index:o}=de(t),s=i.get(a)?.[o],c=z.find(e=>e.date===a);return!s||!c?``:`<div class="daily-item" data-question-key="${t}">
        <p class="from">${r?`${n+1} of ${e.length} · `:``}from <a href="${q(`/lecture/${a}`)}">${M(c.title)}</a> (${Z(a)})</p>
        ${ri(s)}
      </div>`}).join(``),R.id):null}async function Ks(){let e=J;document.title=`Mistakes · Lecture Tutor`;let t=`${Ls(`mistakes`)}
    <h2>Mistakes to redo</h2>
    <p class="intro">Check questions you got wrong, or showed the answer for, before solving them. Solve one on the first try (no wrong tries, no peeking) and it comes off this list.</p>`;if(!G.length){Y.innerHTML=`${t}<p class="empty">No mistakes to redo right now. When you get a check question wrong, it shows up here.</p>`;return}Y.innerHTML=`${t}<p class="loading">Loading your mistakes…</p>`;let n=await Gs(G.map(e=>e.key),e,`Your mistakes`);n!==null&&(Y.innerHTML=`${t}<article class="daily mistakes">${n}</article>`,Y.querySelectorAll(`.daily-item`).forEach(e=>{e.querySelector(`.check`).dataset.mistakeKey=e.dataset.questionKey}))}function qs(e){return(e.dataset.reviewKey??e.dataset.mistakeKey??e.dataset.mockKey)||(X&&e.dataset.checkIndex!==void 0?ue(X,Number(e.dataset.checkIndex)):null)}function Js(e){let t=qs(e),n=t?z.find(e=>e.date===de(t).lectureDate):void 0;if(!t||!n)return;let r=Yi(G,{key:t,lectureTitle:n.title});r!==G&&(G=r,$i(L,G,ys()))}function Ys(e){let t=qs(e);if(!t||!G.some(e=>e.key===t))return;G=Xi(G,t),$i(L,G,ys());let n=Y.querySelector(`.chip[href="${q(`/mistakes`)}"]`);n&&(n.textContent=G.length?`Mistakes (${G.length})`:`Mistakes`);let r=e.querySelector(`.feedback`);r&&(r.textContent=`Correct! ✓ Fixed: taken off your Mistakes list.`)}function Xs(){let e=Y.querySelector(`.daily-progress`);if(!e||!K.today)return;let{keys:t,done:n}=K.today,r=n.length>=t.length;e.classList.toggle(`done`,r),e.textContent=r?`✓ Done for today: all ${t.length} questions. New ones tomorrow.`:`Done today: ${n.length} of ${t.length}.`}function Zs(e,t){let n=e.dataset.reviewKey;n&&K.today&&!K.today.done.includes(n)&&(ve(K,n,As(),t),Ce(L,K,Ss()),Xs(),K.today.done.length>=K.today.keys.length&&oe([`🎉 Daily review done! All ${K.today.keys.length} questions for today.`]))}var Qs=new Map;function $s(){if(!Qs.has(R.id)){let e=z.filter(e=>V.has(e.date)),t=Promise.all(e.map(async e=>Ro(e.date,e.title,Yr(await V.get(e.date)())))).then(e=>e.flat());t.catch(()=>Qs.delete(R.id)),Qs.set(R.id,t)}return Qs.get(R.id)}var ec=40;async function tc(e){let t=J,n=e.trim();document.title=n?`${n} · Search · Lecture Tutor`:`Search · Lecture Tutor`;let r=Ls(`search`,n);if(!n){Y.innerHTML=`${r}<p class="empty">Type a word or two, like <em>Jacobian</em> or <em>chain rule</em>, to find every lecture part about it.</p>`,Y.querySelector(`.search-form input`)?.focus();return}Y.innerHTML=`${r}<p class="loading">Searching the lectures…</p>`;let i;try{i=await $s()}catch{t===J&&(Y.innerHTML=`${r}<p class="empty">The lectures couldn't be loaded for searching. ${Ds}</p>`);return}if(t!==J)return;let a=Uo(i,n),o=`“${M(n)}”`;if(!a.length){Y.innerHTML=`${r}<p class="empty">No lecture parts mention ${o}. Try fewer words, or check the spelling.</p>`;return}let s=a.slice(0,ec).map(({part:e,snippet:t})=>`<li><a class="lecture ready result" href="${e.slug?q(`/lecture/${e.lectureDate}/${e.slug}/found`):q(`/lecture/${e.lectureDate}`)}">
          <span class="date">${Z(e.lectureDate)} · ${M(e.lectureTitle)}</span>
          <span class="title">${M(e.partTitle)}</span>
          <span class="snippet">${M(t.before)}<mark>${M(t.match)}</mark>${M(t.after)}</span>
        </a></li>`).join(``),c=a.length>ec?` Showing the best ${ec}; add a word to narrow it down.`:``;Y.innerHTML=`${r}
    <p class="result-count">${a.length} lecture part${a.length===1?``:`s`} mention ${o}.${c}</p>
    <ul class="lectures search-results">${s}</ul>`}function nc(){return navigator.serviceWorker?.controller?`<p class="offline-saver">
      <button type="button" class="save-offline">📥 Save every lecture for offline</button>
      <span class="offline-status" aria-live="polite">Lectures you've opened already work without internet.</span>
    </p>`:``}function rc(){let e=new Set;for(let t of document.styleSheets){let n;try{n=t.cssRules}catch{continue}for(let r of n)if(r instanceof CSSFontFaceRule&&r.style.getPropertyValue(`font-family`).includes(`KaTeX`)){let n=/url\(["']?([^"')]+\.woff2)["']?\)/.exec(r.style.getPropertyValue(`src`));n&&e.add(new URL(n[1],t.href??location.href).href)}}return[...e]}async function ic(e){let t=e.parentElement.querySelector(`.offline-status`),n=rc().map(e=>()=>fetch(e).then(t=>{if(!t.ok)throw Error(`Font ${e} failed`)})),r=[...V.values(),...hs.values(),...gs.values(),...n];e.disabled=!0;let i=0;t.textContent=`Saving… 0 of ${r.length}`;let a=(await Promise.allSettled(r.map(e=>e().then(()=>{i++,t.textContent=`Saving… ${i} of ${r.length}`})))).filter(e=>e.status===`rejected`).length;e.disabled=!1,t.textContent=a?`Saved ${i} of ${r.length}. ${a} couldn't be saved: check your connection and try again.`:`✓ Saved all ${r.length} files (lectures, reviews, practice tests, and math fonts). They'll open without internet.`}function ac(e){return ua([...H.values()],xa(z,e).map(e=>e.date))}function oc(e){let t=ac(e).length;return t?`<li><a class="lecture ready cards-link" href="${q(`/cards/${P(e)}`)}">
        <span class="title">${M(e.name)} vocabulary flashcards</span>
        <span class="sections">${t} words: think of the meaning, flip the card, then say whether you knew it</span>
      </a></li>`:``}var sc=null,cc=null,lc=!1;function uc(e,t=ac(e)){cc=e,sc=new fa(da(t)),lc=!1,dc()}function dc(){let e=cc,t=sc,n=`<a class="back" href="${q(`/exam/${P(e)}`)}">← ${M(e.name)}</a>`,r=`${n}<header><h1>${M(e.name)} flashcards</h1>
    <p class="lede">Think of what the word means, then flip the card and say whether you knew it. Words you didn't know come back at the end.</p></header>`,i=t.current;if(!t.total){Y.innerHTML=`${r}<p class="empty">No vocabulary words are listed for this exam yet.</p>`;return}if(!i){let i=t.missed;Y.innerHTML=`${r}
      <section class="flashcard done" aria-live="polite">
        <p class="flash-word">Round done!</p>
        <p>You knew <strong>${t.knewFirstTry} of ${t.total}</strong> on the first try.</p>
        ${i.length?`<p>To review: ${i.map(e=>M(e.name)).join(`, `)}.</p>`:`<p>You knew every word. 🎉</p>`}
        <div class="flash-actions">
          ${i.length?`<button type="button" data-card="missed">Practice the ${i.length} you missed</button>`:``}
          <button type="button" data-card="again" class="${i.length?`secondary`:``}">New round</button>
        </div>
      </section>${n}`,i.length||oe([`🎉 You knew all ${t.total} ${M(e.name)} words!`]);return}let a=i.lecture?z.find(e=>e.date===i.lecture):void 0,o=a?`<p class="flash-from">Explained in <a href="${q(i.anchor?`/lecture/${a.date}/${i.anchor}/resume`:`/lecture/${a.date}`)}">${M(a.title)}</a> (${Z(a.date)})</p>`:``;Y.innerHTML=`${r}
    <section class="flashcard" aria-live="polite">
      <p class="flash-count">${t.isRepeat?`Again: you missed this one`:`Word ${t.wordNumber} of ${t.total}`} · Known: ${t.known} of ${t.total}</p>
      <p class="flash-word">${M(i.name)}</p>
      ${lc?`<div class="flash-meaning">${Mo(N(i.definition),R.id)}
               ${i.why?`<p class="why-matters"><strong>Why it matters:</strong> ${N(i.why,!0)}</p>`:``}</div>
             ${o}
             <div class="flash-actions">
               <button type="button" data-card="knew">✓ Knew it</button>
               <button type="button" data-card="missed-one" class="secondary">✗ Didn't know</button>
             </div>`:`<div class="flash-actions"><button type="button" data-card="flip">Flip card</button></div>`}
    </section>${n}`}function fc(e){if(sc&&cc){if(e===`flip`)lc=!0;else if(e===`knew`||e===`missed-one`)sc.answer(e===`knew`),lc=!1;else if(e===`missed`){uc(cc,sc.missed);return}else if(e===`again`){uc(cc);return}dc()}}async function pc(e){let t=J,n=`<a class="back" href="${q(`/exam/${P(e)}`)}">← ${M(e.name)}</a>`;document.title=`${e.name} formula sheet · Lecture Tutor`;let r=xa(z,e).filter(e=>V.has(e.date));if(!r.length){Y.innerHTML=`${n}<header><h1>${M(e.name)} formula sheet</h1></header><p class="empty">No lectures for this exam are written yet.</p>`;return}mc(`formula sheet`,n);let i;try{i=await Promise.all(r.map(async e=>{let t=ma(Yr(await V.get(e.date)()));return t?`<section class="block formula-section">
            <h2 class="formula-lecture"><a href="${q(`/lecture/${e.date}`)}">${Z(e.date)} · ${M(e.title)}</a></h2>
            ${N(t)}
          </section>`:``}))}catch{t===J&&Q(`The formula sheet couldn't be loaded`,Ds);return}t===J&&(Y.innerHTML=`${n}
    <header>
      <h1>${M(e.name)} formula sheet</h1>
      <p class="lede">The key formulas from each lecture's summary, in date order. Tap a lecture's title to open it.</p>
    </header>
    <article class="formula-sheet">${Mo(i.join(``),R.id)}</article>
    ${n}`)}function mc(e,t){Y.innerHTML=`${t}<p class="loading">Loading the ${e}…</p>`}function Q(e,t){Y.innerHTML=`
    <a class="back" href="${q(`/`)}">← All lectures</a>
    <h1>${M(e)}</h1>
    <p class="error">${M(t)}</p>`}function hc(e){let t=R.license?` (${M(R.license)})`:``,n=R.notCopiedFrom?`, not from ${M(R.notCopiedFrom)}`:``;return`<p class="source">Written by AI from ${M(e.source??`an open textbook`)}${t}${n}. AI can make mistakes, so check anything surprising against your textbook.</p>`}async function gc(e,t,n,r,i){let a=J;mc(t,n);let o;try{o=await e()}catch{a===J&&Q(`This ${t} couldn't be loaded`,Ds);return}if(a!==J)return;let s,c;try{let e=Yr(o);s=Mo(ii(e),R.id),c=e.meta}catch(e){Q(`This ${t} couldn't be loaded`,e instanceof Error?e.message:String(e));return}let{header:l,title:u}=r(c);Y.innerHTML=`${n}<header>${l}${hc(c)}</header><article>${s}</article>${n}`,Qe(Y.querySelector(`header`),Y.querySelector(`article`)),ci(Y.querySelector(`article`),u,o),Fr(Y.querySelector(`article`),e=>N(e,!0)),document.title=`${u} · Lecture Tutor`,i?.()}function _c(e,t){let n=document.getElementById(`part-${e}`);if(!n)return;if(t===`resume`){n.scrollIntoView({block:`start`}),n.classList.add(`flash`);return}let r=t===`search`;n.classList.add(`review-target`);let i=r?`🔎 This part matches your search.`:`Review this part: it covers a problem you missed on a practice test.`;n.insertAdjacentHTML(`afterbegin`,`<p class="review-tag">${i}</p>`),n.scrollIntoView({block:`start`})}function vc(e,t,n){let r=z.find(t=>t.date===e),i=V.get(e);!r||!i?Q(`Lecture not found`,`That lecture doesn't exist or hasn't been written yet.`):gc(i,`lecture`,`<a class="back" href="${q(`/`)}">← All lectures</a>`,()=>({header:`<p class="date">${Z(r.date)} · ${ks(r.sections)}</p>
      <h1>${M(r.title)}</h1>`,title:r.title}),()=>{zc(e),t&&_c(t,n),Rc(r),Tc(r),xc(r)})}var yc=e=>M(e).replace(/\n/g,`<br>`);function bc(e,t,n=``){let r=ia(vs,e,t),i=n?`<p class="note-status" role="status">${M(n)}</p>`:``;return r?`<div class="note-text">📝 ${yc(r.text)}</div><button type="button" class="note-edit">Edit note</button>${i}`:`<button type="button" class="note-edit">📝 Add note</button>${i}`}function xc(e){Y.querySelectorAll(`article .block[id^='part-']`).forEach(t=>{let n=t.id.replace(/^part-/,``);t.insertAdjacentHTML(`beforeend`,`<div class="part-note" data-slug="${n}">${bc(e.date,n)}</div>`)})}function Sc(e){let t=ia(vs,X,e.dataset.slug);e.innerHTML=`<textarea class="note-input" rows="3" maxlength="${ea}" aria-label="Your note on this part" placeholder="For example: ask about this in office hours">${M(t?.text??``)}</textarea>
    <div class="note-buttons">
      <button type="button" class="note-save">Save</button>
      <button type="button" class="note-cancel">Cancel</button>
      ${t?`<button type="button" class="note-delete">Delete</button>`:``}
    </div>`,e.querySelector(`textarea`).focus()}function Cc(e,t){let n=e.closest(`.block[id^='part-']`),r=z.find(e=>e.date===X);if(!n||!r)return;let i=aa(vs,{lectureDate:r.date,lectureTitle:r.title,partSlug:e.dataset.slug,partTitle:Lc(n)||`Part`,text:t}),a=la(L,i,bs());vs=i,e.innerHTML=bc(r.date,e.dataset.slug,a?t.trim()?`Note saved.`:`Note deleted.`:`Couldn't save: this browser is blocking storage, so the note will be gone after you leave.`)}function wc(e){return e?`Saved. Tap to remove it from Saved.`:`Save this part`}function Tc(e){Y.querySelectorAll(`article .block[id^='part-']`).forEach(t=>{let n=t.id.replace(/^part-/,``),r=Ii(W,e.date,n);t.insertAdjacentHTML(`afterbegin`,`<button type="button" class="star" aria-pressed="${r}" aria-label="${wc(r)}" title="${wc(r)}">${r?`★`:`☆`}</button>`)})}function Ec(e){let t=e.closest(`.block[id^='part-']`),n=z.find(e=>e.date===X);if(!t||!n)return;let r={lectureDate:n.date,lectureTitle:n.title,partSlug:t.id.replace(/^part-/,``),partTitle:Lc(t)||`Part`};W=Li(W,r),Vi(L,W,xs());let i=Ii(W,r.lectureDate,r.partSlug);e.textContent=i?`★`:`☆`,e.setAttribute(`aria-pressed`,String(i)),e.setAttribute(`aria-label`,wc(i)),e.title=wc(i)}var Dc=null,Oc=[],$=li(),kc=()=>ui(R.id,P(Dc));async function Ac(e){let t=J,n=`<a class="back" href="${q(`/exam/${P(e)}`)}">← ${M(e.name)}</a>`;document.title=`${e.name} mock final · Lecture Tutor`,mc(`questions`,n);let r=xa(z,e).filter(e=>V.has(e.date)),i;try{i=await Promise.all(r.map(async e=>{let t=Yr(await V.get(e.date)());return[e.date,t.blocks.filter(e=>e.kind===`check`).length]}))}catch{t===J&&Q(`The mock final couldn't be loaded`,Ds);return}if(t!==J)return;Dc=e,Oc=i.flatMap(([e,t])=>Array.from({length:t},(t,n)=>ue(e,n))),$=yi(L,kc());let a=`<header><h1>${M(e.name)}: endless mock final</h1>
    <p class="intro">Random check questions from all ${r.length} lectures on the exam (${Oc.length} questions), one at a time, for as long as you like. Which lecture a question is from shows after you answer. Topics you miss come up more often, and missed questions go on your Mistakes list.</p></header>`;if(!Oc.length){Y.innerHTML=`${n}${a}<p class="empty">None of this exam's lectures has check questions yet.</p>`;return}Y.innerHTML=`${n}${a}
    <p class="mock-score" aria-live="polite"></p>
    <article class="daily mock" id="mock-question"></article>
    <p class="mock-actions"><button type="button" class="mock-next" hidden>Next question →</button></p>
    <section class="mock-weak" aria-live="polite"></section>
    <p class="mock-reset-row"><button type="button" class="mock-reset">Reset my score</button></p>
    ${n}`,Y.querySelector(`.mock-next`).addEventListener(`click`,()=>void jc(J));let o=Y.querySelector(`.mock-reset`);o.addEventListener(`click`,()=>{o.dataset.armed?($={...li(),recent:$.recent},bi(L,$,kc()),delete o.dataset.armed,o.textContent=`Score reset`,Nc()):(o.dataset.armed=`true`,o.textContent=`Tap again to erase your score`)}),Nc(),await jc(t)}async function jc(e){let t=pi(Oc,$),n=Y.querySelector(`#mock-question`);if(!t||!n)return;let r=await Gs([t],e,`The next question`,!1);r!==null&&e===J&&(n.innerHTML=r,n.querySelector(`.from`).hidden=!0,n.querySelector(`.check`).dataset.mockKey=t,Y.querySelector(`.mock-next`).hidden=!0,Nc(),n.scrollIntoView({behavior:`smooth`,block:`start`}))}function Mc(e,t){if(e.dataset.mockDone||!Dc)return;e.dataset.mockDone=`true`,$=mi($,e.dataset.mockKey,t),bi(L,$,kc());let n=e.closest(`.daily-item`)?.querySelector(`.from`);n&&(n.hidden=!1);let r=Y.querySelector(`.mock-next`);r&&(r.hidden=!1),Nc()}function Nc(){let e=Y.querySelector(`.mock-score`),t=Y.querySelector(`.mock-weak`);if(!e||!t)return;let{total:n,right:r}=hi($);e.textContent=n?`Score: ${r} of ${n} right on the first try (${Math.round(100*r/n)}%).`:`Score: nothing answered yet. Solve the question below, or show its answer, to get the next one.`;let i=gi($);t.innerHTML=i.length?`<h2>Weakest topics</h2>
       <ul class="mock-topics">${i.map(({date:e,score:t})=>{let n=z.find(t=>t.date===e),r=n?M(n.title):Z(e);return`<li><a href="${q(`/lecture/${e}`)}">${r}</a> <span class="mock-topic-score">${t.right} of ${t.total} right</span></li>`}).join(``)}</ul>`:``}function Pc(e){let t=Ci([...H.values()]),n=e=>q(`/map/${e}`),r=e=>ji([...H.values()],e=>t.get(e)?.length??0,n,e),i=e?H.get(e):void 0;if(!i){document.title=`Concept map · Lecture Tutor`;let t=e?`<p class="empty">There's no word "${M(e)}" in this course's glossary. Pick one below.</p>`:``;Y.innerHTML=`${Ls(`map`)}
      <h2>Concept map</h2>
      <p class="intro">How the ideas in this course connect. Pick a word to see the words it links to and a sentence saying how each one connects.</p>
      ${t}
      ${H.size?r(!0):`<p class="empty">This course has no glossary words yet.</p>`}`,Mi(Y,!0);return}document.title=`${i.name} · Concept map · Lecture Tutor`;let a=t.get(i.id)??[],o=e=>H.get(e).name,s=z.find(e=>e.date===i.lecture),c=i.lecture&&V.has(i.lecture)?`<a class="where-link" href="${q(i.anchor?`/lecture/${i.lecture}/${i.anchor}/resume`:`/lecture/${i.lecture}`)}">Open where it's explained: ${M(s?.title??Z(i.lecture))} →</a>`:``,l=a.map(e=>`<li>
          <a class="map-link-name" href="${n(e.id)}">${M(o(e.id))} →</a>
          ${e.reasons.map(e=>`<p>${N(`**${o(e.from)}:** ${e.sentence}`,!0)}</p>`).join(``)}
        </li>`).join(``);Y.innerHTML=`${Ls(`map`)}
    <p><a class="back" href="${q(`/map`)}">← All words</a></p>
    ${r(!1)}
    <h2>${M(i.name)}</h2>
    <p class="intro">Tap a word in the ring to move it to the middle.</p>
    ${Ai(i,a.map(e=>H.get(e.id)),n)}
    <section class="map-word">
      ${N(i.definition)}
      ${i.why?`<p class="why-matters"><strong>Why it matters:</strong> ${N(i.why,!0)}</p>`:``}
      ${c}
    </section>
    <h3>How it connects (${a.length})</h3>
    <ul class="map-links">${l}</ul>`,Mi(Y,!1)}function Fc(){document.title=`Saved · Lecture Tutor`;let e=W.map(e=>`<li class="saved-row">
          <a class="lecture ready" href="${q(`/lecture/${e.lectureDate}/${e.partSlug}/resume`)}">
            <span class="date">${Z(e.lectureDate)} · ${M(e.lectureTitle)}</span>
            <span class="title">${M(e.partTitle)}</span>
          </a>
          <button type="button" class="unsave" data-date="${e.lectureDate}" data-slug="${e.partSlug}" aria-label="Remove ${M(e.partTitle)} from Saved">Remove</button>
        </li>`).join(``),t=vs.map(e=>`<li><a class="lecture ready note-row" href="${q(`/lecture/${e.lectureDate}/${e.partSlug}/resume`)}">
          <span class="date">${Z(e.lectureDate)} · ${M(e.lectureTitle)}</span>
          <span class="title">${M(e.partTitle)}</span>
          <span class="note-text">📝 ${yc(e.text)}</span>
        </a></li>`).join(``);Y.innerHTML=`${Ls(`saved`)}
    <h2>Saved parts</h2>
    ${W.length?`<ul class="lectures saved-list">${e}</ul>`:`<p class="empty">Nothing saved yet. Tap ☆ next to any part of a lecture to keep it here for review.</p>`}
    <h2>Your notes</h2>
    ${vs.length?`<ul class="lectures">${t}</ul>`:`<p class="empty">No notes yet. Tap 📝 Add note under any part of a lecture to write one.</p>`}`}var Ic=null;function Lc(e){let t=e.querySelector(`h2, .label`)?.cloneNode(!0);return t?(t.querySelectorAll(`.katex`).forEach(e=>{e.replaceWith(je(e.querySelector(`annotation`)?.textContent??``))}),t.textContent.replace(/\s+/g,` `).trim()):``}function Rc(e){Ic?.disconnect();let t=Ui(R.id,_a),n=[...Y.querySelectorAll(`article .block[id^='part-']`)],r=new Set,i=null;Ic=new IntersectionObserver(a=>{for(let e of a){let t=e.target;e.isIntersecting?r.add(t):r.delete(t)}let o=n.find(e=>r.has(e));o&&o!==i&&(i=o,Ki(L,{lectureDate:e.date,lectureTitle:e.title,partSlug:o.id.replace(/^part-/,``),partTitle:Lc(o)||null},t))},{rootMargin:`0px 0px -60% 0px`}),n.forEach(e=>Ic.observe(e))}function zc(e){let t=[...Y.querySelectorAll(`article .check`)];t.forEach((e,t)=>{e.dataset.checkIndex=String(t)}),d(U,e,t.length),l(L,U,_s());let n=new Set(U.solved[e]??[]);t.filter((e,t)=>n.has(t)).forEach(e=>Co(e)),Y.querySelector(`article`).insertAdjacentHTML(`beforeend`,`<p class="lecture-progress" aria-live="polite"></p>`),Bc(e)}function Bc(e){let t=Y.querySelector(`.lecture-progress`);if(!t)return;let n=m(U,e);t.classList.toggle(`done`,n.done),t.textContent=n.done?`✓ Lecture done: all ${n.total} check questions solved.`:`Check questions solved: ${n.solved} of ${n.total}. Solve them all to mark this lecture done.`}function Vc(e){let t=U.tests[e];return t?` · best score ${t.best} / ${t.possible}`:``}function Hc(e){let t=2*Math.PI*52,n=Math.round(e*100);return`<svg class="progress-ring" viewBox="0 0 128 128" role="img" aria-label="${n}% of the course done">
      <circle class="ring-track" cx="64" cy="64" r="52" />
      <circle class="ring-fill" cx="64" cy="64" r="52"
        stroke-dasharray="${t.toFixed(1)}" stroke-dashoffset="${(t*(1-e)).toFixed(1)}" />
      <text x="64" y="62" class="ring-percent">${n}%</text>
      <text x="64" y="82" class="ring-label">done</text>
    </svg>`}function Uc(e){let t=_(e);if(!t.length)return``;let n=e=>B.find(t=>t.name===e);return`<h2>Exams</h2>
    <ul class="exam-bars">${t.map(e=>`<li><a href="${q(`/exam/${P(n(e.name))}`)}">
          <span class="bar-label"><span>${M(e.name)}</span><span>${e.done} of ${e.total} lectures${e.done===e.total?` ✓`:``}</span></span>
          <span class="bar" role="progressbar" aria-label="${M(e.name)} lectures done" aria-valuemin="0" aria-valuemax="${e.total}" aria-valuenow="${e.done}">
            <span class="bar-fill" style="width: ${100*e.done/e.total}%"></span>
          </span>
        </a></li>`).join(``)}</ul>`}function Wc(e){return`<li class="badge-card${e.earned?` earned`:``}">
      <span class="badge-icon" aria-hidden="true">${e.icon}</span>
      <span class="badge-title">${M(e.title)}</span>
      <span class="badge-how">${e.earned?`Unlocked`:`Locked: ${M(e.howTo)}`}</span>
    </li>`}function Gc(){let e=z.filter(e=>V.has(e.date)).map(e=>({lecture:e,status:m(U,e.date)})),t=e.filter(({status:e})=>e.done),n=e.filter(({status:e})=>!e.done&&e.total!==null),r=e.filter(({status:e})=>e.total===null),i=Object.entries(U.tests),a=ws(),o=g(a),s=v(a),c=s.filter(e=>e.earned).length,l=e=>`<ul class="lectures">${e.map(({lecture:e})=>Ps(e)).join(``)}</ul>`,u=(e,t,n)=>`<h2>${e} (${t.length})</h2>${t.length?l(t):`<p class="empty">${n}</p>`}`;Y.innerHTML=`
    ${Ls(`progress`)}
    <section class="progress-hero">
      ${Hc(o.fractionDone)}
      <div class="hero-stats">
        <p><strong>${o.lecturesDone}</strong> of ${o.lecturesWritten} lectures done</p>
        <p><strong>${o.checksSolved}</strong> check question${o.checksSolved===1?``:`s`} solved</p>
        <p><strong>${c}</strong> of ${s.length} badges</p>
        <p class="saved-note">A lecture is done once every check question in it is solved. Saved on this device only.</p>
      </div>
    </section>
    ${Uc(a)}
    <h2>Badges (${c} of ${s.length})</h2>
    <ul class="badge-shelf">${s.map(Wc).join(``)}</ul>
    <h2>Practice tests (${i.length})</h2>
    ${i.length?`<ul class="lectures">${i.map(([e,t])=>`<li><a class="lecture ready test" href="${q(`/practice/${e}`)}">
                <span class="title">${M(t.title)}</span>
                <span class="sections">Best score ${t.best} / ${t.possible}</span>
              </a></li>`).join(``)}</ul>`:`<p class="empty">No practice test submitted yet. Your best score shows here after you press Submit.</p>`}
    ${u(`In progress`,n,`None yet. Open a lecture and answer its check questions to start one.`)}
    ${u(`Done`,t,`None yet. A lecture is done once every check question in it is solved.`)}
    ${u(`Not opened yet`,r,`You've opened every lecture.`)}
    <button type="button" class="reset-progress">Clear my progress</button>`,document.title=`Progress · Lecture Tutor`}function Kc(e){let t=hs.get(P(e));t?gc(t,`review lecture`,`<a class="back" href="${q(`/exam/${P(e)}`)}">← ${M(e.name)}</a>`,t=>({header:`<p class="date">Review for ${M(e.name)} · ${Z(e.date)}</p>
      <h1>${M(t.title??`${e.name} review`)}</h1>`,title:t.title??`${e.name} review`})):Q(`Review not found`,`There's no review lecture for ${e.name} yet.`)}var qc=document.createElement(`aside`);qc.className=`term-popup`,qc.setAttribute(`role`,`dialog`),qc.hidden=!0,document.body.append(qc);function Jc(e){let t=e.sections?`${R.sectionLabel} §${e.sections}`:``;if(!e.lecture)return t?`<p class="where">Explained in ${t}.</p>`:``;let n=`the ${Z(e.lecture)} lecture${t?` (${t})`:``}`;return e.lecture===X&&e.anchor?`<button type="button" class="where-link" data-jump="part-${e.anchor}">Jump to where it's explained ↓</button>`:V.has(e.lecture)&&e.lecture!==X?`<a class="where-link" href="${q(`/lecture/${e.lecture}`)}">Open ${n} →</a>`:`<p class="where">Explained in ${n}.${e.lecture===X?``:` That lecture isn't written yet.`}</p>`}function Yc(e){let t=H.get(e);qc.innerHTML=t?`<button type="button" class="close" aria-label="Close">×</button>
       <h3>${M(t.name)}</h3>
       ${N(t.definition)}
       ${t.why?`<p class="why-matters"><strong>Why it matters:</strong> ${N(t.why,!0)}</p>`:``}
       ${Jc(t)}
       <a class="where-link" href="${q(`/map/${t.id}`)}">See how it connects on the concept map →</a>`:`<button type="button" class="close" aria-label="Close">×</button><p>No definition for this word yet.</p>`,qc.hidden=!1}function Xc(){qc.hidden=!0}document.addEventListener(`click`,e=>{let t=e.target,n=t.closest(`.term`);if(n?.dataset.term){Yc(n.dataset.term);return}let r=t.closest(`[data-jump]`);if(r?.dataset.jump){let e=document.getElementById(r.dataset.jump);Xc(),e?.scrollIntoView({behavior:`smooth`,block:`start`}),e?.classList.add(`flash`),setTimeout(()=>e?.classList.remove(`flash`),1600)}else(t.closest(`.close`)||!t.closest(`.term-popup`))&&Xc()}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&Xc()});function Zc({date:e,section:t}){let n=z.find(t=>t.date===e);if(!n)return``;let r=t?` — <strong>${M(t)}</strong>`:``,i=`${Z(e)} · ${M(n.title)}${r}`,a=q(`/lecture/${e}${t?`/${Ur(t)}`:``}`);return V.has(e)?`<a href="${a}" target="_blank" rel="noopener">${i} ↗</a>`:`<span class="not-written">${i}: lecture not written yet, so read ${ks(n.sections)}</span>`}async function Qc(e){let t=gs.get(e);if(!t){Q(`Practice test not found`,`That practice test doesn't exist.`);return}let n=J;mc(`practice test`,`<a class="back" href="${q(`/`)}">← All lectures</a>`);let r;try{r=await t()}catch{n===J&&Q(`This practice test couldn't be loaded`,Ds);return}if(n!==J)return;let i,a;try{i=Ga(e,r),a=to(i,Zc)}catch(e){Q(`This practice test couldn't be loaded`,e instanceof Error?e.message:String(e));return}let o=B.find(e=>e.name===i.exam);Y.innerHTML=`${o?`<a class="back" href="${q(`/exam/${P(o)}`)}">← ${M(o.name)}</a>`:`<a class="back" href="${q(`/`)}">← All lectures</a>`}${a}`,Es={id:e,best:U.tests[e]?.best,celebrated:!1},lo(i,Zc),document.title=`${i.title} · Lecture Tutor`}function $c(){let e=null;try{e=L.getItem(ms)}catch{}Y.innerHTML=`
    <header>
      <h1>Lecture Tutor</h1>
      <p class="lede">Lectures you can read instead of sitting in class: the big idea, worked examples, and questions to check yourself. Pick a course to start.</p>
    </header>
    <h2>Courses</h2>
    <ul class="lectures">${ya.map(t=>{let n=t.lectures.filter(e=>us.get(t.id)?.has(e.date)).length,r=t.id===e?`<span class="badge">Last opened</span>`:``;return`<li><a class="lecture ready" href="#/${t.id}/">
          <span class="date">${r}</span>
          <span class="title">${M(t.name)}</span>
          <span class="sections">${n} of ${t.lectures.length} lectures written</span>
        </a></li>`}).join(``)}</ul>`,document.title=`Lecture Tutor`}function el(e){if(X=e.kind===`lecture`?e.date:null,e.kind===`lecture`){vc(e.date,e.section,e.via);return}if(e.kind===`practice`){Qc(e.id);return}if(e.kind===`progress`){Gc();return}if(e.kind===`daily`){Ws();return}if(e.kind===`saved`){Fc();return}if(e.kind===`mistakes`){Ks();return}if(e.kind===`search`){tc(e.query);return}if(e.kind===`map`){Pc(e.id);return}let t=e.kind===`home`?void 0:B.find(t=>P(t)===e.slug);e.kind===`cards`&&t?(document.title=`${t.name} flashcards · Lecture Tutor`,uc(t)):e.kind===`mock`&&t?Ac(t):e.kind===`formulas`&&t?pc(t):e.kind===`review`&&t?Kc(t):e.kind===`exam`&&t?zs(t):Rs()}function tl(){let e=jo(location.hash,ya.map(e=>e.id),_a);if(e.kind===`redirect`)location.replace(e.hash);else{if(J++,Ic?.disconnect(),Xc(),Ze(),lo(null),e.kind===`picker`)X=null,$c();else{let t=ba(e.courseId);(t!==R||!z.length)&&Cs(t),el(e.page)}window.scrollTo(0,0)}}ko(),vo(),document.addEventListener(`check-wrong`,e=>Js(e.target)),document.addEventListener(`check-solved`,e=>{let t=e.target;if(!Number(t.dataset.wrongTries??0)&&!t.dataset.answerShown&&Ys(t),t.dataset.mistakeKey)return;if(t.dataset.mockKey){Mc(t,!Number(t.dataset.wrongTries??0)&&!t.dataset.answerShown);return}if(t.dataset.reviewKey){Zs(t,!Number(t.dataset.wrongTries??0));return}let n=t.dataset.checkIndex;if(X&&n!==void 0){let e=v(ws()),t=m(U,X).done;f(U,X,Number(n)),l(L,U,_s()),Bc(X);let r=m(U,X);oe([...!t&&r.done?[`🎉 Lecture done! You solved all ${r.total} check questions.`]:[],...Ts(e)])}}),document.addEventListener(`toggle`,e=>{let t=e.target;if(t instanceof HTMLDetailsElement&&t.classList.contains(`answer`)&&t.open){let e=t.closest(`.check`);e&&!e.classList.contains(`solved`)&&(e.dataset.answerShown=`true`,Js(e),e.dataset.reviewKey&&Zs(e,!1),e.dataset.mockKey&&Mc(e,!1))}},!0),document.addEventListener(`click`,e=>{let t=e.target,n=t.closest(`[data-card]`);if(n){fc(n.dataset.card);return}let r=t.closest(`.part-note`);if(r&&t.closest(`button`)){t.closest(`.note-edit`)?Sc(r):t.closest(`.note-save`)?Cc(r,r.querySelector(`textarea`).value):t.closest(`.note-delete`)?Cc(r,``):t.closest(`.note-cancel`)&&X&&(r.innerHTML=bc(X,r.dataset.slug));return}let i=t.closest(`.star`);if(i){Ec(i);return}let a=t.closest(`.unsave`);if(a){W=W.filter(e=>e.lectureDate!==a.dataset.date||e.partSlug!==a.dataset.slug),Vi(L,W,xs()),Fc();return}let o=t.closest(`.save-offline`);o&&!o.disabled&&ic(o)}),`serviceWorker`in navigator&&window.addEventListener(`load`,()=>{navigator.serviceWorker.register(`./sw.js`).catch(()=>{})}),document.addEventListener(`submit`,e=>{let t=e.target.closest(`.search-form`);if(t){e.preventDefault();let n=t.querySelector(`input`).value.trim();location.hash=q(n?`/search/${encodeURIComponent(n)}`:`/search`)}}),document.addEventListener(`test-scored`,e=>{let{id:t,title:n,score:r,possible:i}=e.detail,a=v(ws());p(U,t,n,r,i),l(L,U,_s());let o=Ts(a),s=Es?.id===t?Es:null;s&&s.best!==void 0&&r>s.best&&!s.celebrated&&(s.celebrated=!0,o.unshift(`⭐ New best on ${M(n)}: ${r} / ${i}, up from ${s.best}!`)),oe(o)}),document.addEventListener(`click`,e=>{e.target.closest(`.reset-progress`)&&confirm(`Clear your saved progress in ${R.name} on this device? This can't be undone.`)&&(u(L,_s()),U=c(L,_s()),Gc())}),window.addEventListener(`hashchange`,tl),tl();