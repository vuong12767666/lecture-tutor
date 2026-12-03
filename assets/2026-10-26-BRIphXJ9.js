var e=`---
title: Triple integrals
date: 2026-10-26
stewart: 15.6
source: OpenStax Calculus Volume 3, §5.4 Triple Integrals
---

:::recap Last time
- A double integral adds up $f \\cdot \\Delta A$ over a flat region. As an iterated integral, the inside limits come from slices (vertical, horizontal, or rays) and the outside limits are numbers.
- Mass $m = \\iint_D \\rho\\, dA$, and the center of mass is where the moments cancel: $\\bar x = \\frac1m \\iint_D x\\rho\\, dA$.
:::

:::check
Warm-up: a plate covers $0 \\le x \\le 2$, $0 \\le y \\le 1$ with density $\\rho = xy$. What is its mass?
answer: 1
???
**Goal.** The mass of the plate $0 \\le x \\le 2$, $0 \\le y \\le 1$ with density $\\rho = xy$. **Plan.** Mass is the integral of the density over the plate. The density is (only $x$) $\\times$ (only $y$) and the limits are numbers, so the integral splits into two single integrals.

1. **Set up.** $m = \\int_0^2\\int_0^1 xy\\, dy\\, dx$.
2. **Split.** $= \\Big(\\int_0^2 x\\, dx\\Big)\\Big(\\int_0^1 y\\, dy\\Big)$.
3. **The $x$ part.** $\\int_0^2 x\\, dx = \\tfrac{2^2}{2} = 2$.
4. **The $y$ part.** $\\int_0^1 y\\, dy = \\tfrac12$.
5. **Multiply.** $2 \\cdot \\tfrac12 = 1$.

**Checking the size.** The plate's area is $2$, and the density goes from $0$ (at the edges $x = 0$ and $y = 0$) up to $2$ (at the corner $(2, 1)$). An average density of $\\tfrac12$ gives mass $\\tfrac12 \\times 2 = 1$; the average of $x$ is $1$ and of $y$ is $\\tfrac12$, and their product is $\\tfrac12$ ✓.

**Answer:** $1$.
:::

:::question Today
How do you add up something spread through a solid in space, like the mass of a solid whose density changes from point to point? And how do you set up the limits when the solid has slanted or curved sides?
:::

:::idea Adding up over a solid
Take a box $B = [a, b] \\times [c, d] \\times [p, q]$ and a function $f(x, y, z)$ on it.
1. **Cut $B$ into small boxes,** each with volume $\\Delta V = \\Delta x\\, \\Delta y\\, \\Delta z$.
2. **Pick a sample point** in each small box, and multiply the value of $f$ there by $\\Delta V$.
3. **Add them up.** The limit as the boxes shrink is the [[triple integral]]:
$$\\iiint_B f\\, dV = \\lim \\sum f(x^*, y^*, z^*)\\, \\Delta V.$$
>>> Steps 1 to 3 with actual numbers
**What a triple integral adds up.** A double integral added (value) $\\times$ (small area) over a flat region. A triple integral does the same over a solid: cut the solid into small boxes, multiply the function's value in each box by the box's volume, and add.

Here it is on the example: $f = xyz^2$ over the box $0 \\le x \\le 1$, $0 \\le y \\le 2$, $0 \\le z \\le 3$.

**Step 1: cut the box into small boxes.** Use cubes of side $1$: one slice along $x$ (from $0$ to $1$), two along $y$ ($0$ to $1$ and $1$ to $2$), three along $z$ ($0$ to $1$, $1$ to $2$, $2$ to $3$). That's $1 \\times 2 \\times 3 = 6$ cubes, each with volume $\\Delta V = 1$.

**Step 2: a value for each cube.** Use each cube's center point. The centers have $x = 0.5$, $y$ equal to $0.5$ or $1.5$, and $z$ equal to $0.5$, $1.5$, or $2.5$. For example, the cube from $(0, 1, 2)$ to $(1, 2, 3)$ has center $(0.5, 1.5, 2.5)$, and $f$ there is $0.5 \\times 1.5 \\times 2.5^2 = 4.6875$.

**Step 3: add value $\\times$ volume over the six cubes.** Each volume is $1$, so just add the six values. Every value is $0.5 \\times y \\times z^2$, so the sum can be grouped:
$$0.5 \\times (0.5 + 1.5) \\times (0.5^2 + 1.5^2 + 2.5^2) = 0.5 \\times 2 \\times 8.75 = 8.75.$$
That's already close to the exact value $9$, found below. Smaller cubes get closer.

**What it means.** There's no "volume under a graph" picture here (that would need a fourth direction). Think of $f$ as an amount packed into the solid, like mass per unit volume; the triple integral is the total amount.
<<<

**What it measures,** each read off the sum:
- **$f = 1$:** each small box adds its own volume, so the total is the **volume** of the solid.
- **$f$ = density** (mass per unit volume): each small box has mass about $f\\, \\Delta V$, so the total is the **mass**.
- **Average value:** $\\frac{1}{\\text{volume}} \\iiint f\\, dV$, the constant value that would give the same total.

There's no "volume under the graph" picture here: the graph of $f(x, y, z)$ would need four dimensions. Think of $f$ as an amount spread through the solid, such as a density, and of the integral as the total amount.

**Computing it on a box.** As with double integrals, use three single integrals, in any of the six orders, for example
$$\\iiint_B f\\, dV = \\int_a^b \\int_c^d \\int_p^q f(x, y, z)\\, dz\\, dy\\, dx.$$
Why: the sum adds the same small boxes however you group them. The inside integral adds one column of boxes along $z$, the middle one adds the columns into a slab along $y$, and the outside one adds the slabs along $x$.
>>> The grouping, on the six cubes
**Columns along $z$.** A column is all the cubes that share the same $x$ and $y$, stacked up the $z$ direction. Inside one column, only $z$ changes.
- The column at $(x, y) = (0.5, 0.5)$ has three cubes with values $0.5 \\times 0.5 \\times 0.25$, $0.5 \\times 0.5 \\times 2.25$, and $0.5 \\times 0.5 \\times 6.25$. Together: $0.25 \\times 8.75 = 2.1875$.
- The column at $(0.5, 1.5)$: $0.5 \\times 1.5 \\times 8.75 = 6.5625$.

**A slab along $y$.** A slab is all the columns that share the same $x$. Here there's one slab, at $x = 0.5$: $2.1875 + 6.5625 = 8.75$.

**All the slabs along $x$.** Only one slab here, so the total is $8.75$.

**What this has to do with the integral.** Adding the cubes in a column becomes the innermost integral (in $z$, with $x$ and $y$ held at one value each). Adding the columns in a slab becomes the middle integral (in $y$, with $x$ held at one value). Adding the slabs becomes the outermost integral (in $x$). Grouping the cubes another way gives another order, and the total is the same, because it's the same six numbers added in a different order.
<<<

**Example.** $\\iiint_B xyz^2\\, dV$ over $B = [0, 1] \\times [0, 2] \\times [0, 3]$, working from the inside out:
- $\\int_0^3 xyz^2\\, dz = xy \\cdot 9 = 9xy$, holding $x$ and $y$ constant.
- $\\int_0^2 9xy\\, dy = 9x \\cdot 2 = 18x$, holding $x$ constant.
- $\\int_0^1 18x\\, dx = 9$.
>>> Each integral of the example, worked out
1. **Inside, in $z$, along one column.** In a column, $x$ and $y$ are single numbers, so $xy$ is a single number and comes out front, like $\\int 5z^2\\, dz = 5\\int z^2\\, dz$: $xy\\int_0^3 z^2\\, dz = xy\\Big[\\tfrac{z^3}{3}\\Big]_0^3 = xy \\cdot \\tfrac{27}{3} = 9xy$.
2. **Middle, in $y$, along one slab.** Now $x$ is a single number, so $9x$ comes out: $9x\\int_0^2 y\\, dy = 9x\\Big[\\tfrac{y^2}{2}\\Big]_0^2 = 9x \\cdot 2 = 18x$.
3. **Outside, in $x$.** $\\int_0^1 18x\\, dx = 18\\Big[\\tfrac{x^2}{2}\\Big]_0^1 = 18 \\cdot \\tfrac12 = 9$.

**Why it split so neatly.** $xyz^2$ is (only $x$) $\\times$ (only $y$) $\\times$ (only $z$), and every limit is a number. At each step, everything that wasn't the current variable came out front as a number. So the answer is the product of three single integrals: $\\Big(\\int_0^1 x\\, dx\\Big)\\Big(\\int_0^2 y\\, dy\\Big)\\Big(\\int_0^3 z^2\\, dz\\Big) = \\tfrac12 \\cdot 2 \\cdot 9 = 9$.

**For example,** on the column at $(x, y) = (0.5, 1)$, $xy = 0.5$ at every point of the column, so the inner integral is $0.5 \\times \\int_0^3 z^2\\, dz = 0.5 \\times 9 = 4.5$, which matches $9xy = 4.5$.
<<<
:::

:::figure 3d-box-cubes
The box $0 \\le x \\le 1$, $0 \\le y \\le 2$, $0 \\le z \\le 3$ cut into six cubes of volume $1$. Each dot is a cube's center, labeled with $f = xyz^2$ there: from $0.0625$ at $(0.5, 0.5, 0.5)$ up to $4.6875$ at $(0.5, 1.5, 2.5)$. The values grow upward (because of $z^2$) and toward the back (because of $y$). Their sum is $8.75$, close to the exact $9$.
:::

:::check
Compute $\\displaystyle\\iiint_B (x + y + z)\\, dV$ over the cube $B = [0, 1] \\times [0, 1] \\times [0, 1]$.
answer: 3/2
???
**Goal.** $\\iiint_B (x + y + z)\\, dV$ over the unit cube. **Plan.** An integral of a sum is the sum of the integrals, so split it into the integrals of $x$, $y$ and $z$, and do one of them.

1. **Split.** $\\iiint_B x\\, dV + \\iiint_B y\\, dV + \\iiint_B z\\, dV$.
2. **The $x$ part.** $\\int_0^1\\int_0^1\\int_0^1 x\\, dx\\, dy\\, dz$. The inside integral is $\\int_0^1 x\\, dx = \\tfrac12$, and the other two just multiply by the lengths $1$ and $1$. So it's $\\tfrac12$.
3. **The $y$ and $z$ parts.** The cube looks the same in every direction, so they're $\\tfrac12$ each too.
4. **Add.** $\\tfrac12 + \\tfrac12 + \\tfrac12 = \\tfrac32$.

**Checking with an average.** The average of $x$ over the cube is $0.5$, the middle of $0$ to $1$; the same for $y$ and $z$. So $x + y + z$ averages $1.5$, and times the volume $1$ that's $1.5$ ✓.

**Answer:** $\\tfrac32$.
:::

:::idea Solids between two surfaces
Most solids aren't boxes. Suppose a solid $E$ sits above a region $D$ of the $xy$-plane, called its **shadow**, between a bottom surface $z = u_1(x, y)$ and a top surface $z = u_2(x, y)$. Then
$$\\iiint_E f\\, dV = \\iint_D \\left[ \\int_{u_1(x, y)}^{u_2(x, y)} f(x, y, z)\\, dz \\right] dA.$$

**Why.** Group the small boxes into vertical columns. The column above a point $(x, y)$ of the shadow contains just the boxes between the bottom surface and the top one, so the inside integral runs over $z$ from $u_1(x, y)$ to $u_2(x, y)$. What's left is a double integral over the shadow $D$, which you set up exactly as on Oct 19, or in polar as on Oct 23.

**Reading the limits:**
1. **Top and bottom.** Which surfaces bound the solid above and below? Solve each one for $z$.
2. **The shadow $D$.** Look straight down at the solid. Its outline is usually where the top and bottom surfaces meet (set them equal), or a given wall.
3. **Describe $D$** with slices or polar coordinates, as before.

**Reading the limits from the inequalities, without drawing:** write the solid as inequalities, solve the ones involving $z$ for $z$ (those give the inside limits), and then treat what's left, which only involves $x$ and $y$, the way Oct 19 did: find where its edges meet, test a point, and write $a \\le x \\le b$, $g_1(x) \\le y \\le g_2(x)$. If the solid is given by a top and bottom only, the shadow is where top $\\ge$ bottom.

**This includes Oct 19's volume formula.** With $f = 1$, the inside integral is $u_2 - u_1$, the height of the column. So the volume is $\\iint_D (\\text{top} - \\text{bottom})\\, dA$, the same formula as before.

**Example.** The tetrahedron in the first octant under the plane $x + 2y + z = 4$.
1. **Top** $z = 4 - x - 2y$, **bottom** $z = 0$.
2. **Shadow.** The top meets the bottom where $4 - x - 2y = 0$, which is the line $x + 2y = 4$. With $x, y \\ge 0$, the shadow is the triangle with corners $(0, 0)$, $(4, 0)$, and $(0, 2)$.
3. **$D$ with vertical slices:** $0 \\le x \\le 4$ and $0 \\le y \\le \\tfrac{4 - x}{2}$.
$$\\text{Volume} = \\int_0^4 \\int_0^{(4-x)/2} \\int_0^{4 - x - 2y} 1\\, dz\\, dy\\, dx.$$
The inside integral is $4 - x - 2y$, the column's height, and the rest is exactly Oct 19's computation, giving $\\tfrac{16}{3}$.
>>> Each step of the tetrahedron, from the inequalities
**The idea.** Above each point of the floor, the solid is a vertical column. The innermost integral, in $z$, gives each column's height; the other two add the columns over the shadow (the part of the floor under the solid).

1. **The solid as rules.** "First octant" means $x \\ge 0$, $y \\ge 0$, $z \\ge 0$. "Under the plane" means $x + 2y + z \\le 4$.
2. **Where each column starts and stops.** In a column, $x$ and $y$ are single numbers and only $z$ changes, so rewrite the rules about $z$. $z \\ge 0$: it starts on the floor. $x + 2y + z \\le 4$: subtract $x + 2y$ from both sides, $z \\le 4 - x - 2y$: it stops at the plane. For example, above $(1, 1)$ the column is $4 - 1 - 2 = 1$ tall.
3. **The shadow.** A column exists only if its top is at or above the floor: $4 - x - 2y \\ge 0$, which is $x + 2y \\le 4$. Above $(4, 1)$ the top would be at $-2$: no column. Together with $x \\ge 0$ and $y \\ge 0$, that's the shadow, a triangle.
4. **Describe the shadow (Oct 19's method).** On the vertical line in the floor at one $x$, only $y$ changes: $x + 2y \\le 4$ gives $y \\le \\tfrac{4 - x}{2}$, and $y \\ge 0$. For any $y$ to fit, $\\tfrac{4 - x}{2} \\ge 0$, so $x \\le 4$; with $x \\ge 0$, $x$ runs from $0$ to $4$.
5. **Integrate.** The innermost integral gives each column's height: $\\int_0^{4 - x - 2y} 1\\, dz = 4 - x - 2y$. What's left, $\\int_0^4 \\int_0^{(4 - x)/2} (4 - x - 2y)\\, dy\\, dx$, is the same double integral worked out step by step on Oct 19: $\\tfrac{16}{3}$.
<<<
:::

:::figure tetrahedron-column
The tetrahedron under $x + 2y + z = 4$, with its shadow $D$ shaded on the $xy$-plane. Above the point $(0.8, 1)$ of the shadow, the column runs from the bottom $z = 0$ up to the slanted top, $z = 4 - 0.8 - 2(1) = 1.2$. The inside integral adds up one such column.
:::

:::figure 3d-tetrahedron
The tetrahedron under $x + 2y + z = 4$ in the first octant, with the slanted face in pink. Choose how the columns run. **Up** ($z$ innermost, as here): the column above $(x, y) = (1, 0.5)$ runs from $z = 0$ to $z = 4 - 1 - 1 = 2$. **Sideways** ($y$ innermost, the next part): the column at $(x, z) = (1, 1)$ runs from $y = 0$ to $y = \\tfrac{4 - 1 - 1}{2} = 1$.
:::

:::theorem Triple integrals over a solid between two surfaces
If $f$ is continuous on $E = \\{(x, y) \\text{ in } D,\\; u_1(x, y) \\le z \\le u_2(x, y)\\}$, where $D$ is a region of the $xy$-plane, then
$$\\iiint_E f\\, dV = \\iint_D \\left[ \\int_{u_1(x, y)}^{u_2(x, y)} f\\, dz \\right] dA.$$

**Why:** put $E$ in a box and set $f = 0$ outside $E$. On the box, the triple integral can be done column by column along $z$. The column above $(x, y)$ is $0$ except between the two surfaces, so its integral is $\\int_{u_1}^{u_2} f\\, dz$, and the columns above points outside $D$ add nothing.
:::

:::check
Find the volume of the solid between the plane $z = 0$ and the paraboloid $z = 4 - x^2 - y^2$.
answer: 8pi
???
**Goal.** The volume between $z = 0$ and $z = 4 - x^2 - y^2$. **Plan.** Volume is (height) added up over the shadow. Find the shadow from where top and bottom meet, then integrate the height in polar, since $x^2 + y^2$ appears.

1. **Top and bottom.** Top $z = 4 - x^2 - y^2$, bottom $z = 0$. Height $4 - x^2 - y^2$.
2. **The shadow.** They meet where $4 - x^2 - y^2 = 0$, so $x^2 + y^2 = 4$: the disk of radius $2$.
3. **In polar.** The height is $4 - r^2$, and $dA = r\\, dr\\, d\\theta$, so the integrand is $(4 - r^2)r = 4r - r^3$.
4. **Inside.** $\\int_0^2 (4r - r^3)\\, dr = \\Big[2r^2 - \\tfrac{r^4}{4}\\Big]_0^2 = 8 - 4 = 4$.
5. **Outside.** $4 \\cdot 2\\pi = 8\\pi$.

**Checking.** A paraboloid fills exactly half of the cylinder around it. The cylinder here has radius $2$ and height $4$, volume $\\pi \\cdot 4 \\cdot 4 = 16\\pi$, and half of that is $8\\pi$ ✓.

**Answer:** $8\\pi$.
:::

:::idea Other orders, other shadows
The innermost variable is the direction of the columns, and the shadow lies in the plane of the other two variables. Any of the six orders works if you describe the solid that way.

**Example.** The same tetrahedron with $y$ innermost. The columns now run in the $y$-direction, from $y = 0$ to the slanted face. Solving $x + 2y + z = 4$ for $y$ gives $y = \\tfrac{4 - x - z}{2}$. The shadow is on the $xz$-plane: the triangle $x + z \\le 4$ with $x, z \\ge 0$, which is $0 \\le x \\le 4$, $0 \\le z \\le 4 - x$.
$$\\int_0^4 \\int_0^{4 - x} \\int_0^{(4 - x - z)/2} 1\\, dy\\, dz\\, dx = \\frac{16}{3}.$$
Same small boxes, grouped along $y$ first, so the same volume.
>>> Each step of the $y$-first setup and integral
**What changes with $y$ innermost.** Now the columns run front to back, in the $y$ direction, instead of up and down. In each one, $x$ and $z$ are single numbers and only $y$ changes. The shadow is on the wall where $y = 0$ (the $xz$-plane), and each column sticks out from that wall.

**The limits, from the rules.** The solid is $x, y, z \\ge 0$ and $x + 2y + z \\le 4$.
1. **Where each column starts and stops:** $y \\ge 0$ (it starts at the wall), and $2y \\le 4 - x - z$ so $y \\le \\tfrac{4 - x - z}{2}$ (it stops at the slanted plane). For example, at $(x, z) = (1, 1)$ the column runs from $y = 0$ to $y = 1$.
2. **The shadow on the wall:** a column exists where it has room, $0 \\le \\tfrac{4 - x - z}{2}$, which is $x + z \\le 4$, along with $x \\ge 0$ and $z \\ge 0$.
3. **Describe it:** on the line at one $x$, $z$ runs from $0$ to $4 - x$, which needs $x \\le 4$. So $x$ runs from $0$ to $4$.

**The integral.**
- **Inside:** $\\int_0^{(4 - x - z)/2} 1\\, dy = \\tfrac{4 - x - z}{2}$, the column's length.
- **Middle:** with $x$ a single number, call $4 - x = c$. Then $\\int_0^c \\tfrac{c - z}{2}\\, dz = \\tfrac12\\Big[cz - \\tfrac{z^2}{2}\\Big]_0^c = \\tfrac12\\Big(c^2 - \\tfrac{c^2}{2}\\Big) = \\tfrac{c^2}{4} = \\tfrac{(4 - x)^2}{4}$.
- **Outside:** $\\int_0^4 \\tfrac{(4 - x)^2}{4}\\, dx = \\tfrac{16}{3}$, the same last step as on Oct 19 ✓. Same solid, same volume, whichever way the columns run.
<<<

**A rule for every order.** The innermost limits may use both outer variables. The middle limits may use only the outermost variable. The outermost limits are numbers. Why: the middle and outer integrals together describe the shadow, a flat region, exactly as on Oct 19.
>>> Why each level may use only the variables outside it
**Outermost limits: numbers.** After all three integrals are done, the answer must be one number (the volume, or the total amount). If the outermost limits had a variable in them, that variable would still be in the answer.

**Middle limits: only the outermost variable.** The middle and outer integrals together describe the shadow, a flat region with two variables. As on Oct 19, a flat region's inside limits can depend on its outside variable (each line in the shadow starts and stops at different places). They can't depend on the innermost variable: by the time you do the middle integral, the innermost one has already been integrated, and its variable is gone.

**Innermost limits: both outer variables.** A column sits above one point of the shadow, so where it starts and stops can depend on both coordinates of that point. In the tetrahedron with $y$ innermost, the column at $(x, z)$ ends at $y = \\tfrac{4 - x - z}{2}$, which uses both $x$ and $z$: at $(1, 1)$ it's $1$, and at $(2, 1)$ it's $\\tfrac12$.

**When another order helps.** Use it when the solid's front and back (or left and right) are simple surfaces, or when the function is easier to integrate in another variable first.
<<<
:::

:::check
Rewrite $\\displaystyle\\int_0^1 \\int_0^{1-x} \\int_0^{1-x-y} f\\, dz\\, dy\\, dx$ with $y$ innermost, in the order $dy\\, dz\\, dx$.
- [x] $\\displaystyle\\int_0^1 \\int_0^{1-x} \\int_0^{1-x-z} f\\, dy\\, dz\\, dx$
- [ ] $\\displaystyle\\int_0^1 \\int_0^{1-x} \\int_0^{1-x-y} f\\, dy\\, dz\\, dx$
  why: The inside limit can't contain $y$ when $y$ is the variable being integrated. Solve $x + y + z = 1$ for $y$ instead: $y = 1 - x - z$.
- [ ] $\\displaystyle\\int_0^1 \\int_0^{1} \\int_0^{1-x-z} f\\, dy\\, dz\\, dx$
  why: The middle limits describe the shadow on the $xz$-plane, the triangle $x + z \\le 1$, so $z$ only runs up to $1 - x$.
- [ ] $\\displaystyle\\int_0^1 \\int_0^{1-z} \\int_0^{1-x-z} f\\, dy\\, dz\\, dx$
  why: The middle variable's limits may use only the outermost variable, $x$. This upper limit, $1 - z$, contains $z$ itself.
???
**Goal.** Rewrite $\\int_0^1\\int_0^{1-x}\\int_0^{1-x-y} f\\, dz\\, dy\\, dx$ in the order $dy\\, dz\\, dx$. **Plan.** Read the solid from the limits, then describe it again with $y$ on the inside: find where $y$ starts and stops, then the shadow on the $xz$-plane.

1. **The solid.** $z$ from $0$ to $1 - x - y$ means $z \\ge 0$ and $x + y + z \\le 1$. With $y \\ge 0$ and $x \\ge 0$ from the other limits, this is the tetrahedron with corners $(0,0,0)$, $(1,0,0)$, $(0,1,0)$, $(0,0,1)$.
2. **$y$ innermost.** For fixed $x$ and $z$, $y$ starts at $0$ and goes up to the slanted face $x + y + z = 1$, which is $y = 1 - x - z$.
3. **The shadow on the $xz$-plane.** Squash the solid flat along $y$ (set $y = 0$): $x \\ge 0$, $z \\ge 0$, $x + z \\le 1$, a triangle.
4. **The middle limits.** In that triangle, for a fixed $x$, $z$ goes from $0$ to $1 - x$.
5. **The outside limits.** $x$ goes from $0$ to $1$.

**Checking.** With $f = 1$ both orders give the tetrahedron's volume, $\\tfrac16$. With $f = y$, both give $\\tfrac{1}{24}$ ✓.

**Answer:** $\\displaystyle\\int_0^1\\int_0^{1-x}\\int_0^{1-x-z} f\\, dy\\, dz\\, dx$.
:::

:::summary Summary
- $\\iiint_E f\\, dV$ adds up $f \\cdot \\Delta V$ over a solid: volume when $f = 1$, mass when $f$ is a density.
- **Between two surfaces:** $\\displaystyle\\iiint_E f\\, dV = \\iint_D \\Big[\\int_{\\text{bottom}}^{\\text{top}} f\\, dz\\Big] dA$, where $D$ is the solid's shadow on the $xy$-plane. Find the shadow where the top and bottom meet, then set up $D$ as before (polar if it's round).
- **Limits without a picture:** write the solid as inequalities, solve the ones with the innermost variable for it, and the shadow is where bottom $\\le$ top. Then set up the shadow as on Oct 19.
- Any of the six orders works. The innermost limits may use both outer variables, the middle limits only the outermost, and the outermost are numbers.

**Common mistakes:**
- Using the shadow's limits for $z$, instead of the bottom and top surfaces.
- Middle limits that contain the middle variable itself.
- Forgetting $r$ when the shadow is done in polar.
:::
`;export{e as default};