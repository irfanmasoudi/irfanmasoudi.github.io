---
layout: page
title: Linear Models for Regression
permalink: /notes/machine-learning/linear-regression/
description: Linear regression, loss functions, basis functions, least squares, maximum likelihood, regularization, and Bayesian linear regression.
nav: false
toc:
  sidebar: right
chart:
  plotly: true
_styles: |
  .hypothesis-table {
    border-collapse: collapse;
    margin: 1.5rem auto;
    color: var(--global-text-color);
  }
  .hypothesis-table th,
  .hypothesis-table td {
    border: 1px solid var(--global-divider-color);
    padding: 0.5rem 1rem;
    text-align: center;
    vertical-align: middle;
  }
  .hypothesis-table thead th {
    font-weight: bold;
  }
  .blr-demo {
    --blr-ink: var(--global-text-color, #212529);
    --blr-muted: var(--global-text-color-light, #6c757d);
    --blr-card: var(--global-card-bg-color, #ffffff);
    --blr-border: var(--global-divider-color, #dee2e6);
    --blr-accent: var(--global-theme-color, #0057b8);
    --blr-mean: #d62728;
    --blr-band: rgba(214, 39, 40, 0.16);
    --blr-true: #2ca02c;
    --blr-grid: rgba(108, 117, 125, 0.2);
    margin: 1.5rem 0 1rem;
    padding: 1rem 1.15rem 0.9rem;
    border: 1px solid var(--blr-border);
    border-radius: 0.75rem;
    background: var(--blr-card);
    color: var(--blr-ink);
  }
  html[data-theme="dark"] .blr-demo {
    --blr-mean: #ff6b6b;
    --blr-band: rgba(255, 107, 107, 0.17);
    --blr-true: #51cf66;
    --blr-grid: rgba(233, 236, 239, 0.12);
  }
  .blr-basis {
    margin: 0 0 0.35rem;
    font-size: 0.85rem;
    line-height: 1.5;
    color: var(--blr-muted);
  }
  .blr-legend {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.35rem 1rem;
    margin: 0.45rem 0 0.1rem;
    padding: 0;
    list-style: none;
    font-size: 0.8rem;
    color: var(--blr-muted);
  }
  .blr-legend li {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    margin: 0;
  }
  .blr-swatch {
    display: inline-block;
    flex: 0 0 auto;
  }
  .blr-swatch--mean {
    width: 1.25rem;
    height: 0;
    border-top: 3px solid var(--blr-mean);
    border-radius: 2px;
  }
  .blr-swatch--band {
    width: 1.25rem;
    height: 0.7rem;
    border-radius: 2px;
    background: var(--blr-band);
  }
  .blr-swatch--true {
    width: 1.25rem;
    height: 0;
    border-top: 2.5px solid var(--blr-true);
    border-radius: 2px;
  }
  .blr-swatch--point {
    width: 0.6rem;
    height: 0.6rem;
    border-radius: 50%;
    background: var(--blr-ink);
  }
  .blr-chart-wrap {
    width: 100%;
    margin: 0.15rem 0 0.1rem;
  }
  .blr-chart {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
    font-family: inherit;
  }
  .blr-grid-line {
    stroke: var(--blr-grid);
    stroke-width: 1;
  }
  .blr-zero-line {
    stroke: var(--blr-border);
    stroke-width: 1.3;
  }
  .blr-axis-line {
    stroke: var(--blr-muted);
    stroke-width: 1.2;
  }
  .blr-tick-text {
    fill: var(--blr-muted);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
  }
  .blr-axis-label {
    fill: var(--blr-ink);
    font-size: 14px;
    font-style: italic;
  }
  .blr-band-path {
    fill: var(--blr-band);
    stroke: none;
  }
  .blr-true-path {
    fill: none;
    stroke: var(--blr-true);
    stroke-width: 2.4;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .blr-mean-path {
    fill: none;
    stroke: var(--blr-mean);
    stroke-width: 2.8;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .blr-point {
    fill: var(--blr-ink);
    stroke: var(--blr-card);
    stroke-width: 1.6;
  }
  .blr-point-ring {
    fill: none;
    stroke: var(--blr-accent);
    stroke-width: 2.2;
  }
  .blr-point-hit {
    fill: transparent;
  }
  .blr-controls {
    margin-top: 0.35rem;
    padding-top: 0.7rem;
    border-top: 1px solid var(--blr-border);
  }
  .blr-slider-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.75rem;
    margin-bottom: 0.3rem;
    font-size: 0.86rem;
    font-weight: 600;
  }
  .blr-slider-row output {
    min-width: 1.75rem;
    padding: 0 0.4rem;
    border: 1px solid var(--blr-border);
    border-radius: 999px;
    font-variant-numeric: tabular-nums;
    text-align: center;
  }
  .blr-slider {
    display: block;
    width: 100%;
    margin: 0;
    accent-color: var(--blr-accent);
    cursor: pointer;
  }
  .blr-slider:focus-visible {
    outline: 2px solid var(--blr-accent);
    outline-offset: 4px;
    border-radius: 4px;
  }
  .blr-button-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 0.65rem;
  }
  .blr-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    min-height: 2.3rem;
    padding: 0.35rem 0.85rem;
    border: 1px solid var(--blr-border);
    border-radius: 999px;
    background: transparent;
    color: var(--blr-ink);
    font: inherit;
    font-size: 0.84rem;
    font-weight: 500;
    line-height: 1.2;
    cursor: pointer;
    transition:
      background-color 0.15s ease,
      border-color 0.15s ease,
      color 0.15s ease;
  }
  .blr-btn:hover {
    border-color: var(--blr-accent);
    color: var(--blr-accent);
  }
  .blr-btn:focus-visible {
    outline: 2px solid var(--blr-accent);
    outline-offset: 2px;
  }
  .blr-btn--primary {
    border-color: var(--blr-accent);
    background: var(--blr-accent);
    color: var(--blr-card);
  }
  .blr-btn--primary:hover {
    background: var(--blr-accent);
    color: var(--blr-card);
    filter: brightness(1.08);
  }
  .blr-btn svg {
    width: 0.85rem;
    height: 0.85rem;
    flex: 0 0 auto;
    fill: currentColor;
  }
  .blr-btn [hidden] {
    display: none;
  }
  .blr-hint {
    margin: 0.7rem 0 0;
    padding-top: 0.6rem;
    border-top: 1px dashed var(--blr-border);
    color: var(--blr-muted);
    font-size: 0.82rem;
    line-height: 1.45;
  }
  @media (max-width: 575.98px) {
    .blr-demo {
      padding: 0.85rem 0.8rem 0.8rem;
    }
    .blr-btn {
      flex: 1 1 auto;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .blr-btn {
      transition: none;
    }
  }
---

This note covers **linear models for regression**: how a linear model is
defined, which loss functions measure its quality, how the least-squares
solution is derived in closed form and by gradient descent, and how maximum
likelihood, regularization (ridge and lasso), and the Bayesian treatment extend
it.

## Regression problems

The goal of regression is to learn a mapping from an input $x$ to a
**continuous output** $t$.

Common examples:

- Predict the stock market price.
- Predict the age of a web user.
- Predict the effect of an actuation in robotics.
- Predict the value of a house.
- Predict the temperature in a building.

## Linear models

Many real processes can be approximated with **linear models**, so linear
regression is a natural starting point:

- Linear regression often appears as a **module of larger systems**.
- Linear problems can be solved **analytically**.
- Linear prediction provides an introduction to many of the **core concepts** of
  machine learning.
- Augmented with **kernels**, it can model non-linear relationships.

### Linear function

A linear function **in the parameters** $w$ is

$$
y(x, w) = w_0 + \sum_{j=1}^{D-1} w_j x_j = w^\top x,
\qquad
x = (1, x_1, \dots, x_{D-1}),
$$

where $w_0$ is the **offset** (bias).

### Loss functions for regression

We need to quantify what it means to do well or poorly on a task, so we define a
**loss (error) function** $L(t, y(x))$. The average, or expected, loss is

$$
\mathbb{E}[L] = \int \int L(t, y(x)) \, p(x, t) \, dx \, dt .
$$

A common choice is the **squared loss**:

$$
\mathbb{E}[L] = \int \int (t - y(x))^2 \, p(x, t) \, dx \, dt .
$$

The optimal solution (assuming a completely flexible function) is the
**conditional average**:

$$
y(x) = \int t \, p(t \mid x) \, dt = \mathbb{E}[t \mid x] .
$$

### Other loss functions

A simple generalization of the squared loss is the **Minkowski loss**:

$$
\mathbb{E}[L] = \int \int \lvert t - y(x) \rvert^q \, p(x, t) \, dx \, dt .
$$

The minimizer of $\mathbb{E}[L]$ is:

- the conditional **mean** for $q = 2$;
- the conditional **median** for $q = 1$;
- the conditional **mode** for $q \to 0$.

## Basis functions

Many real relationships are non-linear in the inputs. To capture them, we pass
each input through a set of
{% hoverdef "basis functions" %}A basis function φ(x) is a fixed transformation of the input, possibly non-linear, chosen before training. Only the weights are learned, so the model stays linear in its parameters.{% endhoverdef %}
and then combine the results linearly:

$$
y(x, w) = w_0 + \sum_{j=1}^{M-1} w_j \varphi_j(x) = w^\top \varphi(x),
\qquad
\varphi(x) = (1, \varphi_1(x), \dots, \varphi_{M-1}(x))^\top .
$$

Examples of basis functions:

- **Polynomial:** $\varphi_j(x) = x^j$.
- **Gaussian:** $\varphi_j(x) = \exp\left(-\dfrac{(x - \mu_j)^2}{2\sigma^2}\right)$.
- **Sigmoidal:** $\varphi_j(x) = \dfrac{1}{1 + \exp\left(\dfrac{\mu_j - x}{\sigma}\right)}$.

### Discriminative vs generative

**Generative approach:**

- Model the joint density $p(x, t) = p(x \mid t) \, p(t)$.
- Infer the conditional density $p(t \mid x) = \dfrac{p(x, t)}{p(x)}$.
- Marginalize to find the conditional mean $\mathbb{E}[t \mid x] = \int t \, p(t \mid x) \, dt$.

**Discriminative approach:**

- Model the conditional density $p(t \mid x)$.
- Marginalize to find the conditional mean $\mathbb{E}[t \mid x] = \int t \, p(t \mid x) \, dt$.

**Direct approach:**

- Find a regression function $y(x)$ directly from the training data.

## Minimizing least squares

Given a data set with $N$ samples, consider the error (loss) function

$$
L(w) = \frac{1}{2} \sum_{n=1}^{N} \left( y(x_n, w) - t_n \right)^2 .
$$

This is (half) the **residual sum of squares** (RSS), also called the **sum of
squared errors** (SSE). It can also be written as the squared $\ell_2$-norm of
the vector of residual errors:

$$
\operatorname{RSS}(w) = \lVert \epsilon \rVert_2^2 = \sum_{i=1}^{N} \epsilon_i^2 .
$$

### Ordinary least squares

Write $\Phi = (\varphi(x_1), \dots, \varphi(x_N))^\top$ and
$t = (t_1, \dots, t_N)^\top$. Then, in matrix form,

$$
L(w) = \frac{1}{2} \operatorname{RSS}(w) = \frac{1}{2} (t - \Phi w)^\top (t - \Phi w) .
$$

The first derivative is the gradient and the second is the **Hessian**:

$$
\frac{\partial L(w)}{\partial w} = -\Phi^\top (t - \Phi w),
\qquad
\frac{\partial^2 L(w)}{\partial w \, \partial w^\top} = \Phi^\top \Phi .
$$

Since $v^\top (\Phi^\top \Phi) v = \lVert \Phi v \rVert_2^2 \ge 0$, the Hessian
$\Phi^\top \Phi$ is **positive semi-definite** (all eigenvalues $\lambda_i \ge 0$),
so $L(w)$ is **convex**. Setting the gradient to zero gives the **normal
equations**

$$
\Phi^\top \Phi \, w = \Phi^\top t .
$$

To solve for $w$ we must invert $\Phi^\top \Phi$, but this is not always possible:
the matrix is **singular** when the columns of $\Phi$ — the basis functions
evaluated on the training points — are **linearly dependent**. Indeed, if
$\Phi v = 0$ for some $v \ne 0$, then

$$
\left( \Phi^\top \Phi \right) v = \Phi^\top (\Phi v) = \Phi^\top 0 = 0,
$$

so $v$ is an eigenvector with **eigenvalue zero** and the inverse does not exist.
This happens, for example, when there are fewer samples than parameters ($N < M$)
or when two features are duplicated, or exist a feature that linearly come from another feature ; the OLS problem then has infinitely many
solutions.

When $\Phi^\top \Phi$ is **non-singular**, the **ordinary least squares** (OLS)
solution is

$$
\hat{w}_{\text{OLS}} = (\Phi^\top \Phi)^{-1} \Phi^\top t .
$$

The complexity is $O(NM^2 + M^3)$; the Cholesky decomposition costs
$M^3 + NM^2/2$, while QR costs $NM^2$.

### Gradient optimization

The closed-form solution is impractical for big data, so we can use sequential
(online) updates via **stochastic gradient descent**. If the loss can be written
as a sum over samples, $L(x) = \sum_n L(x_n)$, then

$$
w^{(k+1)} = w^{(k)} - \alpha^{(k)} \nabla L(x_n)
= w^{(k)} - \alpha^{(k)} \left( w^{(k)\top} \varphi(x_n) - t_n \right) \varphi(x_n),
$$

where $k$ is the iteration and $\alpha$ is the learning rate. For convergence the
learning rate must satisfy

$$
\sum_{k=0}^{\infty} \alpha^{(k)} = +\infty,
\qquad
\sum_{k=0}^{\infty} \left( \alpha^{(k)} \right)^2 < +\infty .
$$

### Geometric interpretation

The target $t$ is an $N$-dimensional vector. Let $\phi_j$ be the $j$-th column of
$\Phi$ and define $\hat{t}$ as the $N$-dimensional vector whose $n$-th element is
$y(x_n, w)$. Since $\hat{t}$ is a linear combination of $\varphi_1, \dots,
\varphi_M$, it lies in an $M$-dimensional subspace $S$. As $\hat{t}$ minimizes the
SSE with respect to $t$, it is the **projection** of $t$ onto $S$:

$$
\hat{t} = \Phi \hat{w} = \Phi (\Phi^\top \Phi)^{-1} \Phi^\top t .
$$

The matrix

$$
H = \Phi (\Phi^\top \Phi)^{-1} \Phi^\top
$$

is called the **hat matrix**.

**Geometric example.** With $N = 3$ and $M = D = 2$,

$$
\Phi = X =
\begin{pmatrix}
1 & 2 \\
1 & -2 \\
1 & 2
\end{pmatrix},
\qquad
t =
\begin{pmatrix}
5 \\
1 \\
2
\end{pmatrix},
\qquad
\hat{t} =
\begin{pmatrix}
3.5 \\
1 \\
3.5
\end{pmatrix}.
$$

The figure below makes the projection picture concrete. Each of the $N=3$
training examples contributes one coordinate, so the target $t$ and the columns
of $\Phi$ are all vectors in $\mathbb{R}^3$. The two columns span a plane
$S = \operatorname{col}(\Phi)$; the target $t$ sits outside it, and the
least-squares prediction is its projection $\hat{t}$ onto $S$.

```plotly
{
  "data": [
    {
      "type": "mesh3d",
      "x": [
        0,
        5,
        5
      ],
      "y": [
        0,
        5,
        -5
      ],
      "z": [
        0,
        5,
        5
      ],
      "i": [
        0
      ],
      "j": [
        1
      ],
      "k": [
        2
      ],
      "color": "rgb(140, 208, 140)",
      "opacity": 0.21,
      "flatshading": true,
      "lighting": {
        "ambient": 1,
        "diffuse": 0,
        "specular": 0,
        "roughness": 1,
        "fresnel": 0
      },
      "hoverinfo": "skip",
      "showlegend": false
    },
    {
      "type": "scatter3d",
      "mode": "lines",
      "x": [
        0,
        5,
        5,
        0
      ],
      "y": [
        0,
        5,
        -5,
        0
      ],
      "z": [
        0,
        5,
        5,
        0
      ],
      "line": {
        "color": "rgb(52, 168, 74)",
        "width": 3,
        "dash": "dash"
      },
      "hoverinfo": "skip",
      "showlegend": false
    },
    {
      "type": "scatter3d",
      "mode": "lines",
      "x": [
        0,
        5
      ],
      "y": [
        -5,
        -5
      ],
      "z": [
        0,
        0
      ],
      "line": {
        "color": "#5f5f5f",
        "width": 2.5
      },
      "hoverinfo": "skip",
      "showlegend": false
    },
    {
      "type": "scatter3d",
      "mode": "lines",
      "x": [
        5,
        5
      ],
      "y": [
        -5,
        5
      ],
      "z": [
        0,
        0
      ],
      "line": {
        "color": "#5f5f5f",
        "width": 2.5
      },
      "hoverinfo": "skip",
      "showlegend": false
    },
    {
      "type": "scatter3d",
      "mode": "lines",
      "x": [
        5,
        0
      ],
      "y": [
        5,
        5
      ],
      "z": [
        0,
        0
      ],
      "line": {
        "color": "#5f5f5f",
        "width": 2.5
      },
      "hoverinfo": "skip",
      "showlegend": false
    },
    {
      "type": "scatter3d",
      "mode": "lines",
      "x": [
        0,
        0
      ],
      "y": [
        5,
        -5
      ],
      "z": [
        0,
        0
      ],
      "line": {
        "color": "#5f5f5f",
        "width": 2.5
      },
      "hoverinfo": "skip",
      "showlegend": false
    },
    {
      "type": "scatter3d",
      "mode": "lines",
      "x": [
        0,
        5
      ],
      "y": [
        -5,
        -5
      ],
      "z": [
        5,
        5
      ],
      "line": {
        "color": "#5f5f5f",
        "width": 2.5
      },
      "hoverinfo": "skip",
      "showlegend": false
    },
    {
      "type": "scatter3d",
      "mode": "lines",
      "x": [
        5,
        5
      ],
      "y": [
        -5,
        5
      ],
      "z": [
        5,
        5
      ],
      "line": {
        "color": "#5f5f5f",
        "width": 2.5
      },
      "hoverinfo": "skip",
      "showlegend": false
    },
    {
      "type": "scatter3d",
      "mode": "lines",
      "x": [
        5,
        0
      ],
      "y": [
        5,
        5
      ],
      "z": [
        5,
        5
      ],
      "line": {
        "color": "#5f5f5f",
        "width": 2.5
      },
      "hoverinfo": "skip",
      "showlegend": false
    },
    {
      "type": "scatter3d",
      "mode": "lines",
      "x": [
        0,
        0
      ],
      "y": [
        5,
        -5
      ],
      "z": [
        5,
        5
      ],
      "line": {
        "color": "#5f5f5f",
        "width": 2.5
      },
      "hoverinfo": "skip",
      "showlegend": false
    },
    {
      "type": "scatter3d",
      "mode": "lines",
      "x": [
        0,
        0
      ],
      "y": [
        -5,
        -5
      ],
      "z": [
        0,
        5
      ],
      "line": {
        "color": "#5f5f5f",
        "width": 2.5
      },
      "hoverinfo": "skip",
      "showlegend": false
    },
    {
      "type": "scatter3d",
      "mode": "lines",
      "x": [
        5,
        5
      ],
      "y": [
        -5,
        -5
      ],
      "z": [
        0,
        5
      ],
      "line": {
        "color": "#5f5f5f",
        "width": 2.5
      },
      "hoverinfo": "skip",
      "showlegend": false
    },
    {
      "type": "scatter3d",
      "mode": "lines",
      "x": [
        5,
        5
      ],
      "y": [
        5,
        5
      ],
      "z": [
        0,
        5
      ],
      "line": {
        "color": "#5f5f5f",
        "width": 2.5
      },
      "hoverinfo": "skip",
      "showlegend": false
    },
    {
      "type": "scatter3d",
      "mode": "lines",
      "x": [
        0,
        0
      ],
      "y": [
        5,
        5
      ],
      "z": [
        0,
        5
      ],
      "line": {
        "color": "#5f5f5f",
        "width": 2.5
      },
      "hoverinfo": "skip",
      "showlegend": false
    },
    {
      "type": "scatter3d",
      "mode": "lines+text",
      "x": [
        0,
        5
      ],
      "y": [
        0,
        1
      ],
      "z": [
        0,
        2
      ],
      "line": {
        "color": "rgb(26, 26, 170)",
        "width": 6
      },
      "text": [
        "",
        "t"
      ],
      "textposition": "middle right",
      "textfont": {
        "family": "\"KaTeX_Main\", \"Latin Modern Roman\", \"CMU Serif\", STIX Two Text, Georgia, serif",
        "size": 24,
        "color": "#111"
      },
      "hoverinfo": "skip",
      "showlegend": false
    },
    {
      "type": "scatter3d",
      "mode": "markers",
      "x": [
        5
      ],
      "y": [
        1
      ],
      "z": [
        2
      ],
      "marker": {
        "size": 6,
        "color": "#111111",
        "line": {
          "width": 0
        }
      },
      "hovertemplate": "t = (5, 1, 2)<extra></extra>",
      "showlegend": false
    },
    {
      "type": "scatter3d",
      "mode": "lines",
      "x": [
        3.5,
        5
      ],
      "y": [
        1,
        1
      ],
      "z": [
        3.5,
        2
      ],
      "line": {
        "color": "rgb(176, 30, 34)",
        "width": 4.5,
        "dash": "dash"
      },
      "hovertemplate": "t \u2212 t\u0302<extra></extra>",
      "showlegend": false
    },
    {
      "type": "scatter3d",
      "mode": "markers+text",
      "x": [
        3.5
      ],
      "y": [
        1
      ],
      "z": [
        3.5
      ],
      "marker": {
        "size": 8,
        "color": "rgb(193, 18, 30)",
        "line": {
          "color": "#7a0b12",
          "width": 1
        }
      },
      "text": [
        "t\u0302"
      ],
      "textposition": "top right",
      "textfont": {
        "family": "\"KaTeX_Main\", \"Latin Modern Roman\", \"CMU Serif\", STIX Two Text, Georgia, serif",
        "size": 26,
        "color": "#111"
      },
      "hovertemplate": "t\u0302 = (3.5, 1, 3.5)<extra></extra>",
      "showlegend": false
    },
    {
      "type": "scatter3d",
      "mode": "markers+text",
      "x": [
        1
      ],
      "y": [
        1
      ],
      "z": [
        1
      ],
      "marker": {
        "size": 6.5,
        "color": "#111111"
      },
      "text": [
        "x\u2081"
      ],
      "textposition": "middle left",
      "textfont": {
        "family": "\"KaTeX_Main\", \"Latin Modern Roman\", \"CMU Serif\", STIX Two Text, Georgia, serif",
        "size": 24,
        "color": "#111"
      },
      "hovertemplate": "x\u2081 = (1, 1, 1)<extra></extra>",
      "showlegend": false
    },
    {
      "type": "scatter3d",
      "mode": "markers+text",
      "x": [
        2
      ],
      "y": [
        -2
      ],
      "z": [
        2
      ],
      "marker": {
        "size": 6.5,
        "color": "#111111"
      },
      "text": [
        "x\u2082"
      ],
      "textposition": "bottom center",
      "textfont": {
        "family": "\"KaTeX_Main\", \"Latin Modern Roman\", \"CMU Serif\", STIX Two Text, Georgia, serif",
        "size": 24,
        "color": "#111"
      },
      "hovertemplate": "x\u2082 = (2, -2, 2)<extra></extra>",
      "showlegend": false
    }
  ],
  "layout": {
    "margin": {
      "l": 0,
      "r": 0,
      "t": 0,
      "b": 0
    },
    "paper_bgcolor": "#ffffff",
    "showlegend": false,
    "height": 520,
    "font": {
      "family": "\"KaTeX_Main\", \"Latin Modern Roman\", \"CMU Serif\", STIX Two Text, Georgia, serif",
      "color": "#1a1a1a"
    },
    "scene": {
      "bgcolor": "#ffffff",
      "aspectmode": "manual",
      "aspectratio": {
        "x": 1,
        "y": 1,
        "z": 1
      },
      "camera": {
        "projection": {
          "type": "orthographic"
        },
        "eye": {
          "x": -0.78,
          "y": -2.05,
          "z": 0.88
        },
        "up": {
          "x": 0,
          "y": 0,
          "z": 1
        },
        "center": {
          "x": 0,
          "y": 0,
          "z": 0
        }
      },
      "xaxis": {
        "range": [
          0,
          5
        ],
        "tickvals": [
          0,
          2,
          4
        ],
        "title": {
          "text": "x\u2081",
          "font": {
            "family": "\"KaTeX_Main\", \"Latin Modern Roman\", \"CMU Serif\", STIX Two Text, Georgia, serif",
            "size": 25,
            "color": "#1a1a1a"
          }
        },
        "tickfont": {
          "family": "\"KaTeX_Main\", \"Latin Modern Roman\", \"CMU Serif\", STIX Two Text, Georgia, serif",
          "size": 16,
          "color": "#2b2b2b"
        },
        "gridcolor": "#d8d8d8",
        "gridwidth": 1.4,
        "zeroline": false,
        "showbackground": false,
        "showline": true,
        "linecolor": "#5f5f5f",
        "linewidth": 2,
        "ticks": "outside",
        "ticklen": 4,
        "tickcolor": "#6b6b6b",
        "tickangle": 0,
        "showspikes": false
      },
      "yaxis": {
        "range": [
          -5,
          5
        ],
        "tickvals": [
          -5,
          0,
          5
        ],
        "title": {
          "text": "x\u2082"
        },
        "tickfont": {
          "family": "\"KaTeX_Main\", \"Latin Modern Roman\", \"CMU Serif\", STIX Two Text, Georgia, serif",
          "size": 16,
          "color": "#2b2b2b"
        },
        "gridcolor": "#d8d8d8",
        "gridwidth": 1.4,
        "zeroline": false,
        "showbackground": false,
        "showline": true,
        "linecolor": "#5f5f5f",
        "linewidth": 2,
        "ticks": "outside",
        "ticklen": 4,
        "tickcolor": "#6b6b6b",
        "tickangle": 0,
        "showspikes": false
      },
      "zaxis": {
        "range": [
          0,
          5
        ],
        "tickvals": [
          2,
          4
        ],
        "title": {
          "text": "x\u2083",
          "font": {
            "family": "\"KaTeX_Main\", \"Latin Modern Roman\", \"CMU Serif\", STIX Two Text, Georgia, serif",
            "size": 25,
            "color": "#1a1a1a"
          }
        },
        "tickfont": {
          "family": "\"KaTeX_Main\", \"Latin Modern Roman\", \"CMU Serif\", STIX Two Text, Georgia, serif",
          "size": 16,
          "color": "#2b2b2b"
        },
        "gridcolor": "#d8d8d8",
        "gridwidth": 1.4,
        "zeroline": false,
        "showbackground": false,
        "showline": true,
        "linecolor": "#5f5f5f",
        "linewidth": 2,
        "ticks": "outside",
        "ticklen": 4,
        "tickcolor": "#6b6b6b",
        "tickangle": 0,
        "showspikes": false
      },
      "hovermode": "closest"
    }
  }
}
```

**Reading the figure.**

The graph shows the **geometric meaning of least squares**: fitting a linear
model is the same as **projecting the data onto the space of predictions**.

- **The data are points in $\mathbb{R}^3$** (one axis per sample): the targets
  $t=(5,1,2)$ and the column vectors $x_1=(1,1,1)$, $x_2=(2,-2,2)$.
- **The green plane $S=\operatorname{col}(\Phi)$** is every prediction the model
  can make, $\hat t=w_1x_1+w_2x_2$.
- **No exact fit:** $t\notin S$, because there are more equations ($3$) than
  parameters ($2$), so some error is unavoidable.
- **Least squares = closest point:** the best prediction is the orthogonal
  projection $\hat t=Ht=(3.5,1,3.5)$, which minimizes
  $\lVert t-\Phi w\rVert_2^2$.
- **Why the residual is perpendicular:** $t-\hat t=(1.5,0,-1.5)$ is orthogonal
  to $x_1$ and $x_2$; this is what makes the error minimal, and it is exactly
  the normal equations $\Phi^\top(t-\Phi\hat w)=0$.
- **The weights are coordinates:** $\hat t=2.25\,x_1+0.625\,x_2$ gives
  $\hat w=(2.25,0.625)$, the projection's position inside the plane.

In one sentence: least squares replaces the unsolvable $\Phi w=t$ with the
solvable **projection of $t$ onto $\operatorname{col}(\Phi)$**, and the
projection's coordinates are the fitted weights.

### Maximum likelihood estimation

Model the output variable $t$ as a deterministic function $y$ of the input $x$
plus random noise $\epsilon$:

$$
t = f(x) + \epsilon,
\qquad
\epsilon \sim \mathcal{N}\left(0, \sigma^2\right).
$$

We want to approximate $f(x)$ with $y(x, w)$. Given $N$ samples with inputs
$X = \lbrace x_1, \dots, x_N \rbrace$ and outputs $t = (t_1, \dots, t_N)^\top$,
the likelihood is

$$
p(t \mid X, w, \sigma^2) = \prod_{n=1}^{N} \mathcal{N}\left(t_n \mid w^\top \varphi(x_n), \sigma^2\right).
$$

Assuming the samples are independent and identically distributed (i.i.d.), the
log-likelihood is

$$
\ell(w) = \ln p(t \mid X, w, \sigma^2)
= \sum_{n=1}^{N} \ln p(t_n \mid x_n, w, \sigma^2)
= -\frac{N}{2} \ln\left(2\pi\sigma^2\right) - \frac{1}{2\sigma^2} \operatorname{RSS}(w).
$$

Setting the gradient to zero gives the **maximum likelihood estimation** (MLE)
solution

$$
w_{\text{MLE}} = (\Phi^\top \Phi)^{-1} \Phi^\top t,
$$

which coincides with the OLS solution. **Least squares is maximum likelihood estimation of a linear model with additive Gaussian noise**, and it
belongs to the discriminative family of methods.

### Variance of the parameters

Assume the observations $t_i$ are uncorrelated with constant variance $\sigma^2$,
and that the $x_i$ are fixed (non-random). The variance-covariance matrix of the
least-squares estimate is

$$
\operatorname{Var}(\hat{w}_{\text{OLS}}) = (\Phi^\top \Phi)^{-1} \sigma^2 .
$$

The variance $\sigma^2$ is usually estimated by

$$
\hat{\sigma}^2 = \frac{1}{N - M} \sum_{n=1}^{N} \left( t_n - \hat{w}^\top \varphi(x_n) \right)^2 .
$$

If the model is linear in the features and the noise is additive and Gaussian,
then

$$
\hat{w} \sim \mathcal{N}\left(w, (\Phi^\top \Phi)^{-1} \sigma^2\right),
\qquad
(N - M) \, \hat{\sigma}^2 \sim \sigma^2 \chi^2_{N-M}.
$$

These properties can be used to form hypothesis tests and confidence intervals.

### Gauss-Markov theorem

> **Theorem (Gauss-Markov).** The least-squares estimate of $w$ has the smallest
> variance among all linear unbiased estimates.

It follows that the least-squares estimator has the lowest MSE of all linear
estimators with no bias. However, there may exist a **biased** estimator with a
smaller MSE.

### Multiple outputs

With multiple outputs we could use a different set of basis functions for each
output, obtaining independent regression problems. Usually a single set of basis
functions is used instead, giving

$$
\hat{W}_{\text{MLE}} = (\Phi^\top \Phi)^{-1} \Phi^\top T .
$$

For each output $t_k$,

$$
\hat{w}_k = (\Phi^\top \Phi)^{-1} \Phi^\top t_k,
$$

where $t_k$ is an $N$-dimensional column vector. The solution **decouples**
between the different outputs, and the pseudo-inverse
$\Phi^\dagger = (\Phi^\top \Phi)^{-1} \Phi^\top$ needs to be computed only once.

## Under-fitting vs over-fitting

- With **low-order polynomials** we get **under-fitting**.
- With **high-order polynomials** we get an excellent fit on the training data
  but a poor representation of the true function: **over-fitting**.

We want good **generalization**, evaluated on a separate test set. A common
measure is the root-mean-square error

$$
E_{\text{RMS}} = \sqrt{\frac{2 \operatorname{RSS}(\hat{w})}{N}} .
$$

The figure below shows fits of increasing degree to the same training data. The
linear fit under-fits, the cubic fit captures the trend, and the high-degree fit
interpolates the noise.

```plotly
{
  "data": [
    {
      "type": "scatter",
      "mode": "markers",
      "x": [
        0.0,
        0.1111111111111111,
        0.2222222222222222,
        0.3333333333333333,
        0.4444444444444444,
        0.5555555555555556,
        0.6666666666666666,
        0.7777777777777778,
        0.8888888888888888,
        1.0
      ],
      "y": [
        0.6546866861292526,
        0.45718851542782946,
        1.0953684469569336,
        0.9070514090114655,
        0.5758617456325303,
        -0.7346108840980682,
        -0.9821632172261678,
        -1.195216595771787,
        -0.943684777693282,
        -0.23627206794334718
      ],
      "name": "training data",
      "marker": {
        "color": "#111111",
        "size": 9
      }
    },
    {
      "type": "scatter",
      "mode": "lines",
      "x": [
        0.0,
        0.02,
        0.04,
        0.06,
        0.08,
        0.1,
        0.12,
        0.14,
        0.16,
        0.18,
        0.2,
        0.22,
        0.24,
        0.26,
        0.28,
        0.3,
        0.32,
        0.34,
        0.36,
        0.38,
        0.4,
        0.42,
        0.44,
        0.46,
        0.48,
        0.5,
        0.52,
        0.54,
        0.56,
        0.58,
        0.6,
        0.62,
        0.64,
        0.66,
        0.68,
        0.7,
        0.72,
        0.74,
        0.76,
        0.78,
        0.8,
        0.82,
        0.84,
        0.86,
        0.88,
        0.9,
        0.92,
        0.94,
        0.96,
        0.98,
        1.0
      ],
      "y": [
        0.0,
        0.12533323356430426,
        0.2486898871648548,
        0.3681245526846779,
        0.4817536741017153,
        0.5877852522924731,
        0.6845471059286886,
        0.7705132427757893,
        0.8443279255020151,
        0.9048270524660196,
        0.9510565162951535,
        0.9822872507286886,
        0.9980267284282716,
        0.9980267284282716,
        0.9822872507286886,
        0.9510565162951536,
        0.9048270524660195,
        0.844327925502015,
        0.7705132427757893,
        0.6845471059286888,
        0.5877852522924732,
        0.4817536741017156,
        0.36812455268467814,
        0.24868988716485482,
        0.12533323356430454,
        1.2246467991473532e-16,
        -0.12533323356430429,
        -0.24868988716485502,
        -0.3681245526846783,
        -0.481753674101715,
        -0.587785252292473,
        -0.6845471059286887,
        -0.7705132427757894,
        -0.8443279255020153,
        -0.9048270524660198,
        -0.9510565162951535,
        -0.9822872507286887,
        -0.9980267284282716,
        -0.9980267284282716,
        -0.9822872507286887,
        -0.9510565162951536,
        -0.9048270524660199,
        -0.8443279255020155,
        -0.7705132427757896,
        -0.684547105928689,
        -0.5877852522924734,
        -0.4817536741017153,
        -0.3681245526846787,
        -0.24868988716485535,
        -0.12533323356430465,
        -2.4492935982947064e-16
      ],
      "name": "true function",
      "line": {
        "color": "#999999",
        "width": 1.5,
        "dash": "dash"
      }
    },
    {
      "type": "scatter",
      "mode": "lines",
      "x": [
        0.0,
        0.02,
        0.04,
        0.06,
        0.08,
        0.1,
        0.12,
        0.14,
        0.16,
        0.18,
        0.2,
        0.22,
        0.24,
        0.26,
        0.28,
        0.3,
        0.32,
        0.34,
        0.36,
        0.38,
        0.4,
        0.42,
        0.44,
        0.46,
        0.48,
        0.5,
        0.52,
        0.54,
        0.56,
        0.58,
        0.6,
        0.62,
        0.64,
        0.66,
        0.68,
        0.7,
        0.72,
        0.74,
        0.76,
        0.78,
        0.8,
        0.82,
        0.84,
        0.86,
        0.88,
        0.9,
        0.92,
        0.94,
        0.96,
        0.98,
        1.0
      ],
      "y": [
        0.9486150231494891,
        0.9090632592652109,
        0.8695114953809329,
        0.8299597314966547,
        0.7904079676123765,
        0.7508562037280985,
        0.7113044398438203,
        0.6717526759595422,
        0.6322009120752641,
        0.5926491481909859,
        0.5530973843067077,
        0.5135456204224297,
        0.47399385653815157,
        0.43444209265387346,
        0.3948903287695953,
        0.35533856488531723,
        0.31578680100103906,
        0.2762350371167609,
        0.23668327323248284,
        0.19713150934820467,
        0.1575797454639265,
        0.11802798157964844,
        0.07847621769537028,
        0.03892445381109211,
        -0.0006273100731859493,
        -0.04017907395746412,
        -0.07973083784174217,
        -0.11928260172602034,
        -0.1588343656102985,
        -0.19838612949457646,
        -0.23793789337885463,
        -0.2774896572631328,
        -0.31704142114741096,
        -0.35659318503168913,
        -0.3961449489159673,
        -0.43569671280024524,
        -0.4752484766845234,
        -0.5148002405688016,
        -0.5543520044530797,
        -0.5939037683373579,
        -0.6334555322216361,
        -0.673007296105914,
        -0.7125590599901922,
        -0.7521108238744704,
        -0.7916625877587485,
        -0.8312143516430267,
        -0.8707661155273049,
        -0.9103178794115828,
        -0.949869643295861,
        -0.9894214071801392,
        -1.0289731710644174
      ],
      "name": "degree 1 (under-fit)",
      "line": {
        "color": "#1f77b4",
        "width": 2
      }
    },
    {
      "type": "scatter",
      "mode": "lines",
      "x": [
        0.0,
        0.02,
        0.04,
        0.06,
        0.08,
        0.1,
        0.12,
        0.14,
        0.16,
        0.18,
        0.2,
        0.22,
        0.24,
        0.26,
        0.28,
        0.3,
        0.32,
        0.34,
        0.36,
        0.38,
        0.4,
        0.42,
        0.44,
        0.46,
        0.48,
        0.5,
        0.52,
        0.54,
        0.56,
        0.58,
        0.6,
        0.62,
        0.64,
        0.66,
        0.68,
        0.7,
        0.72,
        0.74,
        0.76,
        0.78,
        0.8,
        0.82,
        0.84,
        0.86,
        0.88,
        0.9,
        0.92,
        0.94,
        0.96,
        0.98,
        1.0
      ],
      "y": [
        0.3932112301326656,
        0.5474539452583107,
        0.6800170064856402,
        0.791829277133683,
        0.8838196205214681,
        0.9569168999680238,
        1.0120499787923796,
        1.050147720313564,
        1.072138987850606,
        1.0789526447225342,
        1.0715175542483777,
        1.0507625797471656,
        1.017616584537926,
        0.9730084319396884,
        0.9178669852714819,
        0.8531211078523342,
        0.7796996630012756,
        0.698531514037333,
        0.6105455242795378,
        0.5166705570469172,
        0.41783547565849877,
        0.3149691434333157,
        0.20900042369039218,
        0.10085817974875977,
        -0.008528725072554977,
        -0.11823142745451909,
        -0.22732106407810804,
        -0.33486877162428996,
        -0.43994568677403745,
        -0.5416229462083231,
        -0.6389716866081159,
        -0.7310630446543875,
        -0.8169681570281062,
        -0.8957581604102494,
        -0.9665041914817856,
        -1.0282773869236825,
        -1.0801488834169133,
        -1.1211898176424517,
        -1.1504713262812665,
        -1.167064546014334,
        -1.170040613522616,
        -1.158470665487087,
        -1.1314258385887186,
        -1.0879772695084853,
        -1.0271960949273549,
        -0.9481534515263021,
        -0.8499204759862931,
        -0.7315683049883042,
        -0.5921680752133014,
        -0.4307909233422542,
        -0.246507986056141
      ],
      "name": "degree 3",
      "line": {
        "color": "#2ca02c",
        "width": 2
      }
    },
    {
      "type": "scatter",
      "mode": "lines",
      "x": [
        0.0,
        0.02,
        0.04,
        0.06,
        0.08,
        0.1,
        0.12,
        0.14,
        0.16,
        0.18,
        0.2,
        0.22,
        0.24,
        0.26,
        0.28,
        0.3,
        0.32,
        0.34,
        0.36,
        0.38,
        0.4,
        0.42,
        0.44,
        0.46,
        0.48,
        0.5,
        0.52,
        0.54,
        0.56,
        0.58,
        0.6,
        0.62,
        0.64,
        0.66,
        0.68,
        0.7,
        0.72,
        0.74,
        0.76,
        0.78,
        0.8,
        0.82,
        0.84,
        0.86,
        0.88,
        0.9,
        0.92,
        0.94,
        0.96,
        0.98,
        1.0
      ],
      "y": [
        0.6546892356187592,
        -1.607623391767619,
        -2.019901813166855,
        -1.525006673458663,
        -0.711324583747896,
        0.08597604786923443,
        0.7053343140583354,
        1.0975319865916202,
        1.2797979114142446,
        1.302612224347301,
        1.2268329428586877,
        1.109044124576598,
        0.9932861021921867,
        0.9075743071027518,
        0.8638438805718911,
        0.8601726413507127,
        0.8843350325803403,
        0.9179244084313591,
        0.9404504422566085,
        0.9329725431407887,
        0.8809689564999914,
        0.7762646969460008,
        0.6179496178683763,
        0.4123107622043989,
        0.17188066256771606,
        -0.08623453368048217,
        -0.34253634752747075,
        -0.5775823180032376,
        -0.7744428179271381,
        -0.920906793289987,
        -1.011191257184123,
        -1.0469390598132122,
        -1.037334462441322,
        -0.9982263657354906,
        -0.9502246820711662,
        -0.9158262967098381,
        -0.9157333339662728,
        -0.9646480327710378,
        -1.0669654396861006,
        -1.2129373478655907,
        -1.3760484475824342,
        -1.5125285056019493,
        -1.5641225614454015,
        -1.4654546129604569,
        -1.1575490650939173,
        -0.6093183352277265,
        0.15091556010156637,
        0.9915228573372588,
        1.618658695158956,
        1.499408534160466,
        -0.23627238180779386
      ],
      "name": "degree 9 (over-fit)",
      "line": {
        "color": "#d62728",
        "width": 2
      }
    }
  ],
  "layout": {
    "title": {
      "text": "Under-fitting vs over-fitting"
    },
    "xaxis": {
      "title": {
        "text": "x"
      },
      "range": [
        0,
        1
      ],
      "zeroline": false
    },
    "yaxis": {
      "title": {
        "text": "t"
      },
      "range": [
        -2.5,
        2.5
      ]
    },
    "legend": {
      "orientation": "h",
      "x": 0.5,
      "xanchor": "center",
      "y": -0.22,
      "yanchor": "top"
    },
    "hovermode": "closest",
    "margin": {
      "l": 50,
      "r": 30,
      "t": 50,
      "b": 80
    },
    "height": 420
  }
}
```

Increasing the number of training samples reduces over-fitting. The parameters,
however, grow rapidly with model complexity, as shown below (the columns are the
fitted weights for increasing polynomial degree $M$):

<div class="table-responsive">
  <table class="hypothesis-table">
    <thead>
      <tr>
        <th></th>
        <th>$M = 0$</th>
        <th>$M = 1$</th>
        <th>$M = 3$</th>
        <th>$M = 9$</th>
      </tr>
    </thead>
    <tbody>
      <tr><th>$\hat{w}_0$</th><td>0.19</td><td>0.82</td><td>0.31</td><td>0.35</td></tr>
      <tr><th>$\hat{w}_1$</th><td></td><td>-1.27</td><td>7.99</td><td>232.37</td></tr>
      <tr><th>$\hat{w}_2$</th><td></td><td></td><td>-25.43</td><td>-5321.83</td></tr>
      <tr><th>$\hat{w}_3$</th><td></td><td></td><td></td><td>48568.31</td></tr>
      <tr><th>$\hat{w}_4$</th><td></td><td></td><td></td><td>-231639.30</td></tr>
      <tr><th>$\hat{w}_5$</th><td></td><td></td><td></td><td>640042.26</td></tr>
      <tr><th>$\hat{w}_6$</th><td></td><td></td><td></td><td>-1061800.52</td></tr>
      <tr><th>$\hat{w}_7$</th><td></td><td></td><td></td><td>1042400.18</td></tr>
      <tr><th>$\hat{w}_8$</th><td></td><td></td><td></td><td>-557682.99</td></tr>
      <tr><th>$\hat{w}_9$</th><td></td><td></td><td></td><td>125201.43</td></tr>
    </tbody>
  </table>
</div>

As the table shows, increasing $M$ makes the fitted weights grow dramatically —
from order $1$ for small $M$ to order $10^5$–$10^6$ for $M=9$. These huge
coefficients are what let the polynomial swing sharply between the training
points to chase the noise: the model lowers its training error only by becoming
extremely sensitive, which is precisely over-fitting. This is the motivation for
**regularization**, which penalizes large weights and keeps the fitted function
smooth.

## Regularization

### Ridge regression

One way to reduce the MSE is to change the loss function:

$$
L(w) = L_D(w) + \lambda L_W(w),
$$

where $L_D(w)$ is the error on the data (e.g., RSS) and $L_W(w)$ measures model
complexity. Taking $L_W(w) = \frac{1}{2} w^\top w = \frac{1}{2} \lVert w \rVert_2^2$
gives

$$
L(w) = \frac{1}{2} \sum_{i=1}^{N} \left( t_i - w^\top \varphi(x_i) \right)^2
     + \frac{\lambda}{2} \lVert w \rVert_2^2 .
$$

This is called **ridge regression** (or **weight decay**), a
**regularization** (or **parameter shrinkage**) method. The loss is still
quadratic in $w$, so

$$
\hat{w}_{\text{ridge}} = \left( \lambda I + \Phi^\top \Phi \right)^{-1} \Phi^\top t .
$$

The figure below shows how increasing $\lambda$ shrinks the weights and smooths
an otherwise over-fitted high-degree polynomial.

```plotly
{
  "data": [
    {
      "type": "scatter",
      "mode": "markers",
      "x": [
        0.0,
        0.1111111111111111,
        0.2222222222222222,
        0.3333333333333333,
        0.4444444444444444,
        0.5555555555555556,
        0.6666666666666666,
        0.7777777777777778,
        0.8888888888888888,
        1.0
      ],
      "y": [
        0.6546866861292526,
        0.45718851542782946,
        1.0953684469569336,
        0.9070514090114655,
        0.5758617456325303,
        -0.7346108840980682,
        -0.9821632172261678,
        -1.195216595771787,
        -0.943684777693282,
        -0.23627206794334718
      ],
      "name": "training data",
      "marker": {
        "color": "#111111",
        "size": 9
      }
    },
    {
      "type": "scatter",
      "mode": "lines",
      "x": [
        0.0,
        0.02,
        0.04,
        0.06,
        0.08,
        0.1,
        0.12,
        0.14,
        0.16,
        0.18,
        0.2,
        0.22,
        0.24,
        0.26,
        0.28,
        0.3,
        0.32,
        0.34,
        0.36,
        0.38,
        0.4,
        0.42,
        0.44,
        0.46,
        0.48,
        0.5,
        0.52,
        0.54,
        0.56,
        0.58,
        0.6,
        0.62,
        0.64,
        0.66,
        0.68,
        0.7,
        0.72,
        0.74,
        0.76,
        0.78,
        0.8,
        0.82,
        0.84,
        0.86,
        0.88,
        0.9,
        0.92,
        0.94,
        0.96,
        0.98,
        1.0
      ],
      "y": [
        0.6546892356187592,
        -1.607623391767619,
        -2.019901813166855,
        -1.525006673458663,
        -0.711324583747896,
        0.08597604786923443,
        0.7053343140583354,
        1.0975319865916202,
        1.2797979114142446,
        1.302612224347301,
        1.2268329428586877,
        1.109044124576598,
        0.9932861021921867,
        0.9075743071027518,
        0.8638438805718911,
        0.8601726413507127,
        0.8843350325803403,
        0.9179244084313591,
        0.9404504422566085,
        0.9329725431407887,
        0.8809689564999914,
        0.7762646969460008,
        0.6179496178683763,
        0.4123107622043989,
        0.17188066256771606,
        -0.08623453368048217,
        -0.34253634752747075,
        -0.5775823180032376,
        -0.7744428179271381,
        -0.920906793289987,
        -1.011191257184123,
        -1.0469390598132122,
        -1.037334462441322,
        -0.9982263657354906,
        -0.9502246820711662,
        -0.9158262967098381,
        -0.9157333339662728,
        -0.9646480327710378,
        -1.0669654396861006,
        -1.2129373478655907,
        -1.3760484475824342,
        -1.5125285056019493,
        -1.5641225614454015,
        -1.4654546129604569,
        -1.1575490650939173,
        -0.6093183352277265,
        0.15091556010156637,
        0.9915228573372588,
        1.618658695158956,
        1.499408534160466,
        -0.23627238180779386
      ],
      "name": "\u03bb = 0",
      "line": {
        "color": "#d62728",
        "width": 2
      }
    },
    {
      "type": "scatter",
      "mode": "lines",
      "x": [
        0.0,
        0.02,
        0.04,
        0.06,
        0.08,
        0.1,
        0.12,
        0.14,
        0.16,
        0.18,
        0.2,
        0.22,
        0.24,
        0.26,
        0.28,
        0.3,
        0.32,
        0.34,
        0.36,
        0.38,
        0.4,
        0.42,
        0.44,
        0.46,
        0.48,
        0.5,
        0.52,
        0.54,
        0.56,
        0.58,
        0.6,
        0.62,
        0.64,
        0.66,
        0.68,
        0.7,
        0.72,
        0.74,
        0.76,
        0.78,
        0.8,
        0.82,
        0.84,
        0.86,
        0.88,
        0.9,
        0.92,
        0.94,
        0.96,
        0.98,
        1.0
      ],
      "y": [
        0.7840771293683171,
        0.795449926012089,
        0.8040343285996444,
        0.8097186859470645,
        0.8123899656528447,
        0.8119341723570733,
        0.808236849457357,
        0.8011836762787865,
        0.7906611740769357,
        0.776557535732095,
        0.758763595569711,
        0.7371739574162834,
        0.7116883007718099,
        0.6822128868492388,
        0.6486622881982773,
        0.6109613676953677,
        0.5690475348435937,
        0.5228733095858179,
        0.47240922619137776,
        0.4176471122312742,
        0.3586037802088949,
        0.29532517206298414,
        0.2278909995067605,
        0.15641992601182117,
        0.08107533918773792,
        0.002071765348059018,
        -0.08031801880922942,
        -0.16575511924384737,
        -0.2538258408426207,
        -0.34403212199083266,
        -0.43578101899273614,
        -0.5283731682634101,
        -0.6209901504915785,
        -0.7126806771529149,
        -0.8023455158357188,
        -0.8887210668256749,
        -0.9703614992837094,
        -1.0456193511406866,
        -1.1126244925249427,
        -1.1692613481333065,
        -1.2131442694534154,
        -1.2415909431447314,
        -1.251593717187762,
        -1.239788721615479,
        -1.2024226557479798,
        -1.1353171088608567,
        -1.0338302761296814,
        -0.8928159265074105,
        -0.706579473908336,
        -0.4688309976915821,
        -0.1726350529588504
      ],
      "name": "\u03bb = 1e-2",
      "line": {
        "color": "#ff7f0e",
        "width": 2
      }
    },
    {
      "type": "scatter",
      "mode": "lines",
      "x": [
        0.0,
        0.02,
        0.04,
        0.06,
        0.08,
        0.1,
        0.12,
        0.14,
        0.16,
        0.18,
        0.2,
        0.22,
        0.24,
        0.26,
        0.28,
        0.3,
        0.32,
        0.34,
        0.36,
        0.38,
        0.4,
        0.42,
        0.44,
        0.46,
        0.48,
        0.5,
        0.52,
        0.54,
        0.56,
        0.58,
        0.6,
        0.62,
        0.64,
        0.66,
        0.68,
        0.7,
        0.72,
        0.74,
        0.76,
        0.78,
        0.8,
        0.82,
        0.84,
        0.86,
        0.88,
        0.9,
        0.92,
        0.94,
        0.96,
        0.98,
        1.0
      ],
      "y": [
        0.7125937375907341,
        0.6946057126588353,
        0.6758228384294335,
        0.6562128997740843,
        0.6357425557330144,
        0.6143773642584908,
        0.592081825510987,
        0.5688194483281725,
        0.5445528453835377,
        0.5192438635515695,
        0.49285375709986956,
        0.46534341253538253,
        0.4366736352420528,
        0.4068055094606978,
        0.3757008446787026,
        0.3433227231172946,
        0.30963616472765504,
        0.2746089279339551,
        0.23821246629158013,
        0.20042306326232096,
        0.16122316944516163,
        0.1206029688414901,
        0.07856220307708557,
        0.035112284950118276,
        -0.009721264775401613,
        -0.05589602075772805,
        -0.10334945731715044,
        -0.15199531133731542,
        -0.20171945867440969,
        -0.2523752558536048,
        -0.30377829566191433,
        -0.3557005219730199,
        -0.4078636457627028,
        -0.45993180079323526,
        -0.5115033738614864,
        -0.5621019408185416,
        -0.6111662357783574,
        -0.658039077039324,
        -0.7019551692456681,
        -0.742027697215293,
        -0.7772336226570283,
        -0.8063975906932603,
        -0.8281743486935919,
        -0.8410295754115159,
        -0.8432190137990782,
        -0.8327657961541631,
        -0.8074358454313445,
        -0.7647112316202209,
        -0.7017613570647937,
        -0.6154118394637433,
        -0.5021109560544
      ],
      "name": "\u03bb = 3e-1",
      "line": {
        "color": "#1f77b4",
        "width": 2
      }
    }
  ],
  "layout": {
    "title": {
      "text": "Ridge regression shrinks the weights"
    },
    "xaxis": {
      "title": {
        "text": "x"
      },
      "range": [
        0,
        1
      ],
      "zeroline": false
    },
    "yaxis": {
      "title": {
        "text": "t"
      },
      "range": [
        -2.5,
        2.5
      ]
    },
    "legend": {
      "orientation": "h",
      "x": 0.5,
      "xanchor": "center",
      "y": -0.22,
      "yanchor": "top"
    },
    "hovermode": "closest",
    "margin": {
      "l": 50,
      "r": 30,
      "t": 50,
      "b": 80
    },
    "height": 420
  }
}
```

### Lasso

Another popular regularization method is **lasso**:

$$
L(w) = \frac{1}{2} \sum_{i=1}^{N} \left( t_i - w^\top \varphi(x_i) \right)^2
     + \frac{\lambda}{2} \lVert w \rVert_1,
\qquad
\lVert w \rVert_1 = \sum_{j=1}^{M} \lvert w_j \rvert .
$$

Unlike ridge, lasso is **non-linear** in the $w_j$ and has **no closed-form
solution** (it is a quadratic programming problem). It has the advantage of
setting some weights **exactly to zero** for sufficiently large $\lambda$, so
lasso yields **sparse models**.

### Lasso vs ridge

Equivalently, for a fixed loss level they constrain the weights to a **budget**: a
**circle** $\lVert w\rVert_2 \le t$ for ridge (**squared** weights) and a
**diamond** $\lVert w\rVert_1 \le t$ for lasso (**absolute** weights). A larger
$\lambda$ corresponds to a smaller budget $t$.

The figure below shows this geometrically. The blue **contours** are the data
loss (RSS), and the orange region is the allowed budget. Training picks the
point of the region that touches the **smallest** loss contour.

The strength of regularization is controlled by $\lambda$:

- $\lambda \to 0$: the budget is huge, so the solution approaches the
  unconstrained OLS point (the blue dot); almost no regularization.
- Moderate $\lambda$: weights are shrunk, trading a little bias for lower
  variance and better generalization.
- Large $\lambda$: the budget shrinks toward the origin, all weights are pushed
  toward zero (for lasso, more become exactly zero) which make the RSS increase.

```plotly
{
  "data": [
    {
      "type": "scatter",
      "mode": "lines",
      "x": [
        1.0924858845171275,
        1.09163299100573,
        1.0890756421635117,
        1.0848178309871137,
        1.0788662055432556,
        1.0712300585885672,
        1.0619213130600533,
        1.0509545034588421,
        1.038346753156287,
        1.024117747657856,
        1.0082897038665497,
        0.9908873353938464,
        0.9719378139723311,
        0.9514707270302596,
        0.9295180314943028,
        0.9061140038925982,
        0.8812951868360205,
        0.8551003319612327,
        0.8275703394246056,
        0.7987481940414779,
        0.7686788981704713,
        0.7374094014476479,
        0.7049885274802278,
        0.6714668976143217,
        0.6368968518957083,
        0.6013323673470659,
        0.5648289736892589,
        0.5274436666382701,
        0.48923481891315684,
        0.45026208909397863,
        0.4105863284720069,
        0.3702694860376562,
        0.3293745117544908,
        0.2879652582703283,
        0.24610638121890993,
        0.20386323826780403,
        0.16130178707016543,
        0.11848848227969119,
        0.07549017178956675,
        0.032373992357415345,
        -0.010792735220778017,
        -0.05394261122409866,
        -0.09700826224336666,
        -0.13992244637671486,
        -0.18261815821984007,
        -0.2250287334869849,
        -0.267087953099308,
        -0.3087301465781146,
        -0.34989029458151333,
        -0.39050413042440024,
        -0.4305082404232599,
        -0.46984016290910147,
        -0.5084384857539449,
        -0.5462429422585635,
        -0.5831945052517853,
        -0.6192354792544098,
        -0.6543095905638541,
        -0.6883620751188549,
        -0.721339764007054,
        -0.7531911664819387,
        -0.7838665503595339,
        -0.8133180196693022,
        -0.8414995894380156,
        -0.8683672574898347,
        -0.8938790731504798,
        -0.917995202748232,
        -0.9406779918094815,
        -0.9618920238517179,
        -0.9816041756821647,
        -0.9997836691157116,
        -1.016402119031398,
        -1.0314335776924095,
        -1.044854575260388,
        -1.0566441564407996,
        -1.0667839132021386,
        -1.075258013517884,
        -1.0820532260863283,
        -1.0871589409896871,
        -1.0905671862602226,
        -1.092272640327529,
        -1.092272640327529,
        -1.0905671862602229,
        -1.0871589409896871,
        -1.0820532260863285,
        -1.075258013517884,
        -1.0667839132021388,
        -1.0566441564407998,
        -1.044854575260388,
        -1.0314335776924095,
        -1.016402119031398,
        -0.9997836691157117,
        -0.9816041756821646,
        -0.961892023851718,
        -0.9406779918094816,
        -0.9179952027482321,
        -0.8938790731504797,
        -0.8683672574898346,
        -0.8414995894380158,
        -0.8133180196693024,
        -0.7838665503595337,
        -0.7531911664819386,
        -0.7213397640070539,
        -0.6883620751188556,
        -0.6543095905638547,
        -0.61923547925441,
        -0.5831945052517855,
        -0.5462429422585642,
        -0.5084384857539456,
        -0.46984016290910174,
        -0.4305082404232599,
        -0.39050413042440074,
        -0.3498902945815138,
        -0.30873014657811443,
        -0.26708795309930805,
        -0.22502873348698516,
        -0.18261815821984057,
        -0.13992244637671467,
        -0.09700826224336645,
        -0.05394261122409893,
        -0.010792735220778286,
        0.03237399235741483,
        0.07549017178956699,
        0.11848848227969142,
        0.16130178707016543,
        0.20386323826780375,
        0.24610638121890968,
        0.28796525827032876,
        0.32937451175449106,
        0.3702694860376562,
        0.41058632847200666,
        0.4502620890939784,
        0.4892348189131573,
        0.5274436666382702,
        0.5648289736892589,
        0.6013323673470657,
        0.636896851895708,
        0.6714668976143219,
        0.7049885274802279,
        0.7374094014476479,
        0.7686788981704712,
        0.7987481940414776,
        0.827570339424605,
        0.8551003319612328,
        0.8812951868360205,
        0.906114003892598,
        0.9295180314943025,
        0.9514707270302593,
        0.9719378139723311,
        0.9908873353938463,
        1.0082897038665495,
        1.0241177476578558,
        1.038346753156287,
        1.050954503458842,
        1.0619213130600533,
        1.0712300585885672,
        1.0788662055432554,
        1.0848178309871137,
        1.0890756421635117,
        1.09163299100573,
        1.0924858845171275
      ],
      "y": [
        0.0,
        0.043160407980622977,
        0.08625342610763295,
        0.1292117697486737,
        0.17196836454961206,
        0.2144564511631795,
        0.25660968948576846,
        0.29836226223962864,
        0.3396489777387336,
        0.3804053716778595,
        0.42056780778594555,
        0.46007357718657704,
        0.498860996310452,
        0.536869503206952,
        0.5740397521044399,
        0.6103137060716358,
        0.6456347276353978,
        0.6799476672134114,
        0.7131989492237167,
        0.7453366557366193,
        0.7763106075383748,
        0.8060724424800739,
        0.8345756909893977,
        0.8617758486273379,
        0.8876304455765962,
        0.9120991129531614,
        0.9351436458375306,
        0.9567280629271558,
        0.9768186627169758,
        0.9953840761203167,
        1.012395315447996,
        1.0278258196691599,
        1.0416514958831773,
        1.0538507569378472,
        1.0644045551351717,
        1.0732964119720771,
        1.0805124438696396,
        1.0860413838506457,
        1.0898745991316396,
        1.09200610460199,
        1.09243257216893,
        1.0911533359539787,
        1.0881703933326308,
        1.0834884018156936,
        1.0771146717771345,
        1.0690591550398012,
        1.0593344293368323,
        1.0479556786730182,
        1.0349406696167816,
        1.020309723559789,
        1.0040856849875108,
        0.9862938858102687,
        0.9669621058104635,
        0.946120529267745,
        0.9238016978298405,
        0.9000404597026357,
        0.8748739152388372,
        0.8483413590101772,
        0.8204842184536019,
        0.7913459891872497,
        0.7609721670972038,
        0.7294101773010676,
        0.6967093000992749,
        0.6629205940297477,
        0.6280968161460538,
        0.5922923396435268,
        0.5555630689619778,
        0.5179663524975503,
        0.4795608930600036,
        0.44040665621524805,
        0.4005647766562285,
        0.36009746274836046,
        0.31906789939855246,
        0.27754014939947264,
        0.23557905340310345,
        0.19325012867976238,
        0.1506194668206586,
        0.10775363054372061,
        0.06471954976381479,
        0.021584417089625173,
        -0.021584417089624906,
        -0.06471954976381404,
        -0.10775363054371988,
        -0.15061946682065835,
        -0.1932501286797621,
        -0.2355790534031032,
        -0.2775401493994719,
        -0.3190678993985522,
        -0.36009746274836013,
        -0.4005647766562283,
        -0.44040665621524777,
        -0.47956089306000377,
        -0.5179663524975501,
        -0.5555630689619776,
        -0.5922923396435265,
        -0.628096816146054,
        -0.662920594029748,
        -0.6967093000992747,
        -0.7294101773010674,
        -0.7609721670972039,
        -0.7913459891872499,
        -0.820484218453602,
        -0.8483413590101767,
        -0.8748739152388367,
        -0.9000404597026356,
        -0.9238016978298403,
        -0.9461205292677446,
        -0.966962105810463,
        -0.9862938858102686,
        -1.0040856849875108,
        -1.0203097235597889,
        -1.0349406696167816,
        -1.0479556786730184,
        -1.0593344293368323,
        -1.0690591550398012,
        -1.0771146717771343,
        -1.0834884018156936,
        -1.0881703933326308,
        -1.0911533359539787,
        -1.09243257216893,
        -1.09200610460199,
        -1.0898745991316396,
        -1.0860413838506457,
        -1.0805124438696396,
        -1.0732964119720771,
        -1.064404555135172,
        -1.0538507569378472,
        -1.0416514958831773,
        -1.0278258196691599,
        -1.0123953154479963,
        -0.9953840761203169,
        -0.9768186627169756,
        -0.9567280629271557,
        -0.9351436458375306,
        -0.9120991129531615,
        -0.8876304455765964,
        -0.8617758486273377,
        -0.8345756909893975,
        -0.806072442480074,
        -0.7763106075383749,
        -0.7453366557366197,
        -0.7131989492237172,
        -0.6799476672134113,
        -0.6456347276353978,
        -0.6103137060716359,
        -0.5740397521044402,
        -0.5368695032069526,
        -0.49886099631045183,
        -0.46007357718657715,
        -0.42056780778594577,
        -0.38040537167785987,
        -0.3396489777387342,
        -0.29836226223962947,
        -0.2566096894857685,
        -0.21445645116317977,
        -0.1719683645496125,
        -0.12921176974867438,
        -0.0862534261076338,
        -0.04316040798062304,
        -2.6758186831751303e-16
      ],
      "hoverinfo": "skip",
      "fill": "toself",
      "fillcolor": "rgba(255,165,0,0.55)",
      "line": {
        "color": "#e08a00",
        "width": 2
      }
    },
    {
      "type": "scatter",
      "mode": "lines",
      "x": [
        1.05,
        1.0496486892091073,
        1.0485953053665262,
        1.0468414932060826,
        1.0443899910972751,
        1.0412446267696356,
        1.0374103113361848,
        1.0328930316253113,
        1.02769984083305,
        1.0218388475103544,
        1.0153192029025562,
        1.0081510866607817,
        1.0003456909476363,
        0.9919152029619696,
        0.9828727859100119,
        0.9732325584525908,
        0.9630095726605168,
        0.9522197905125629,
        0.9408800589727291,
        0.9290080836857073,
        0.9166224013316202,
        0.9037423506831948,
        0.8903880424105644,
        0.8765803276808448,
        0.8623407656015125,
        0.8476915895584162,
        0.8326556725009857,
        0.8172564912288351,
        0.8015180897355283,
        0.7854650416667364,
        0.7691224119514072,
        0.7525157176658542,
        0.7356708881918713,
        0.7186142247310804,
        0.7013723592387278,
        0.683972212841047,
        0.6664409538011166,
        0.6488059550988414,
        0.6310947516912951,
        0.613334997520152,
        0.5955544223333404,
        0.5777807883883338,
        0.5600418471046793,
        0.5423652957334529,
        0.5247787341112875,
        0.5073096215665057,
        0.4899852340446378,
        0.4728326215202705,
        0.45587856576172303,
        0.4391495385144949,
        0.4226716601687774,
        0.4064706589755659,
        0.3905718308750485,
        0.37500000000000006,
        0.35977947991584414,
        0.34493403565790803,
        0.33048684662513983,
        0.31646047038823,
        0.30287680746864115,
        0.2897570671435446,
        0.277121734330051,
        0.2649905376004443,
        0.2533824183783581,
        0.24231550136399094,
        0.2318070662345389,
        0.2218735206640301,
        0.21253037470469,
        0.2037922165698361,
        0.19567268985611402,
        0.18818447224064166,
        0.18133925568632048,
        0.17514772818622387,
        0.16961955707556486,
        0.16476337393729934,
        0.16058676112493392,
        0.1570962399235814,
        0.154297260367748,
        0.1521941927317511,
        0.15079032070605536,
        0.15008783627017908,
        0.15008783627017908,
        0.1507903207060553,
        0.1521941927317511,
        0.15429726036774793,
        0.1570962399235814,
        0.16058676112493386,
        0.16476337393729923,
        0.16961955707556486,
        0.17514772818622387,
        0.18133925568632042,
        0.1881844722406416,
        0.19567268985611408,
        0.2037922165698361,
        0.21253037470468994,
        0.22187352066403004,
        0.23180706623453895,
        0.242315501363991,
        0.25338241837835807,
        0.26499053760044416,
        0.2771217343300511,
        0.28975706714354466,
        0.3028768074686412,
        0.3164604703882298,
        0.33048684662513955,
        0.3449340356579079,
        0.359779479915844,
        0.3749999999999998,
        0.3905718308750482,
        0.4064706589755658,
        0.4226716601687774,
        0.43914953851449473,
        0.4558785657617228,
        0.4728326215202706,
        0.4899852340446378,
        0.5073096215665056,
        0.5247787341112873,
        0.542365295733453,
        0.5600418471046794,
        0.5777807883883337,
        0.5955544223333403,
        0.6133349975201517,
        0.6310947516912953,
        0.6488059550988415,
        0.6664409538011166,
        0.6839722128410469,
        0.7013723592387276,
        0.7186142247310806,
        0.7356708881918714,
        0.7525157176658542,
        0.7691224119514071,
        0.7854650416667363,
        0.8015180897355285,
        0.8172564912288353,
        0.8326556725009857,
        0.8476915895584162,
        0.8623407656015123,
        0.8765803276808449,
        0.8903880424105644,
        0.9037423506831948,
        0.9166224013316202,
        0.9290080836857072,
        0.9408800589727289,
        0.952219790512563,
        0.9630095726605168,
        0.9732325584525907,
        0.9828727859100119,
        0.9919152029619693,
        1.0003456909476363,
        1.0081510866607817,
        1.015319202902556,
        1.0218388475103544,
        1.02769984083305,
        1.032893031625311,
        1.0374103113361848,
        1.0412446267696356,
        1.0443899910972751,
        1.0468414932060826,
        1.0485953053665262,
        1.0496486892091073,
        1.05
      ],
      "y": [
        1.9,
        1.917777972115278,
        1.9355281860374702,
        1.9532229269146146,
        1.9708345665093232,
        1.9883356063369968,
        2.0056987206014427,
        2.0228967988608626,
        2.039902988357589,
        2.0566907359454794,
        2.0732338295495008,
        2.0895064390927733,
        2.105483156827171,
        2.121139037004501,
        2.1364496348263327,
        2.1513910446116435,
        2.1659399371227064,
        2.180073595990922,
        2.1937699531857344,
        2.20700762347124,
        2.2197659377966925,
        2.2320249755687773,
        2.2437655957552476,
        2.254969466771378,
        2.2656190951025565,
        2.2756978526183307,
        2.2851900025352605,
        2.2940807239880368,
        2.3023561351705024,
        2.3100033150104466,
        2.317010323344325,
        2.3233662195604055,
        2.329061079681237,
        2.334086011858761,
        2.338433170257879,
        2.3420957673067884,
        2.3450680842949736,
        2.3473454803022937,
        2.3489243994452256,
        2.3498023764289573,
        2.3499780403966506,
        2.349451117069872,
        2.3482224291768476,
        2.3462938951678676,
        2.3436685262198567,
        2.340350421534777,
        2.3363447619392113,
        2.3316578017951177,
        2.326296859234386,
        2.3202703047324422,
        2.3135875480387464,
        2.306259023484585,
        2.2982961736911,
        2.2897114317029974,
        2.2805182015758216,
        2.2707308374471142,
        2.2603646211241317,
        2.249435738223119,
        2.237961252897389,
        2.225959081193675,
        2.2134479630783486,
        2.2004474331771875,
        2.186977790274377,
        2.1730600656183667,
        2.158715990084074,
        2.1439679602427013,
        2.128839003392149,
        2.1133527416026245,
        2.097533354833582,
        2.0814055431795873,
        2.064994488304052,
        2.0483258141210534,
        2.031425546786639,
        2.0143200740620686,
        1.9970361041124596,
        1.9796006238051578,
        1.962040856572947,
        1.9443842199078902,
        1.9266582825521714,
        1.908890721452776,
        1.891109278547224,
        1.8733417174478286,
        1.8556157800921098,
        1.8379591434270528,
        1.820399376194842,
        1.8029638958875402,
        1.7856799259379315,
        1.768574453213361,
        1.7516741858789464,
        1.7350055116959482,
        1.7185944568204126,
        1.7024666451664177,
        1.6866472583973753,
        1.671160996607851,
        1.6560320397572985,
        1.6412840099159256,
        1.6269399343816329,
        1.6130222097256228,
        1.5995525668228123,
        1.5865520369216513,
        1.5740409188063247,
        1.5620387471026107,
        1.550564261776881,
        1.539635378875868,
        1.5292691625528856,
        1.5194817984241782,
        1.5102885682970026,
        1.5017038263089004,
        1.4937409765154153,
        1.4864124519612534,
        1.4797296952675576,
        1.4737031407656138,
        1.468342198204882,
        1.4636552380607888,
        1.459649578465223,
        1.4563314737801432,
        1.4537061048321323,
        1.4517775708231522,
        1.4505488829301276,
        1.4500219596033492,
        1.4501976235710425,
        1.451075600554774,
        1.452654519697706,
        1.4549319157050262,
        1.4579042326932117,
        1.4615668297421207,
        1.4659139881412386,
        1.470938920318763,
        1.4766337804395944,
        1.482989676655675,
        1.489996684989553,
        1.4976438648294976,
        1.5059192760119633,
        1.5148099974647393,
        1.524302147381669,
        1.5343809048974433,
        1.5450305332286218,
        1.5562344042447522,
        1.5679750244312225,
        1.580234062203307,
        1.59299237652876,
        1.606230046814265,
        1.6199264040090777,
        1.6340600628772937,
        1.6486089553883563,
        1.663550365173667,
        1.6788609629954983,
        1.694516843172829,
        1.7104935609072265,
        1.726766170450499,
        1.7433092640545202,
        1.7600970116424106,
        1.777103201139137,
        1.7943012793985573,
        1.811664393663003,
        1.8291654334906764,
        1.846777073085385,
        1.8644718139625291,
        1.882222027884722,
        1.9
      ],
      "hoverinfo": "skip",
      "line": {
        "color": "#1f3fbf",
        "width": 2
      }
    },
    {
      "type": "scatter",
      "mode": "lines",
      "x": [
        1.275,
        1.2744730338136612,
        1.2728929580497894,
        1.270262239809124,
        1.2665849866459127,
        1.2618669401544538,
        1.2561154670042773,
        1.249339547437967,
        1.241549761249575,
        1.2327582712655316,
        1.222978804353834,
        1.2122266299911728,
        1.2005185364214546,
        1.1878728044429543,
        1.174309178865018,
        1.1598488376788862,
        1.1445143589907754,
        1.1283296857688443,
        1.1113200884590935,
        1.093512125528561,
        1.0749336019974303,
        1.055613526024792,
        1.0355820636158466,
        1.0148704915212672,
        0.9935111484022687,
        0.9715373843376243,
        0.9489835087514785,
        0.9258847368432528,
        0.9022771346032925,
        0.8781975625001046,
        0.8536836179271108,
        0.8287735764987814,
        0.803506332287807,
        0.7779213370966207,
        0.7520585388580916,
        0.7259583192615706,
        0.6996614307016749,
        0.6732089326482622,
        0.6466421275369427,
        0.6200024962802279,
        0.5933316335000107,
        0.5666711825825006,
        0.540062770657019,
        0.5135479436001794,
        0.4871681011669313,
        0.46096443234975865,
        0.43497785106695674,
        0.40924893228040576,
        0.38381784864258456,
        0.3587243077717424,
        0.3340074902531661,
        0.30970598846334885,
        0.2858577463125727,
        0.26250000000000007,
        0.23966921987376621,
        0.217401053486862,
        0.1957302699377097,
        0.174690705582345,
        0.1543152112029617,
        0.13463560071531688,
        0.11568260149507648,
        0.0974858064006664,
        0.08007362756753711,
        0.06347325204598642,
        0.047710599351808325,
        0.032810280996045105,
        0.01879556205703492,
        0.005688324854754123,
        -0.0064909652158289255,
        -0.01772329163903752,
        -0.02799111647051933,
        -0.037278407720664264,
        -0.04557066438665269,
        -0.052854939094051034,
        -0.05911985831259914,
        -0.06435564011462791,
        -0.06855410944837803,
        -0.0717087109023733,
        -0.07381451894091695,
        -0.07486824559473138,
        -0.07486824559473138,
        -0.07381451894091706,
        -0.0717087109023733,
        -0.06855410944837814,
        -0.06435564011462791,
        -0.05911985831259925,
        -0.052854939094051145,
        -0.04557066438665269,
        -0.037278407720664264,
        -0.02799111647051944,
        -0.01772329163903763,
        -0.0064909652158288145,
        0.005688324854754123,
        0.01879556205703492,
        0.032810280996044994,
        0.047710599351808436,
        0.06347325204598653,
        0.08007362756753711,
        0.09748580640066618,
        0.11568260149507664,
        0.134635600715317,
        0.15431521120296177,
        0.17469070558234467,
        0.1957302699377093,
        0.2174010534868619,
        0.23966921987376605,
        0.2624999999999997,
        0.28585774631257227,
        0.3097059884633487,
        0.3340074902531661,
        0.35872430777174213,
        0.3838178486425843,
        0.4092489322804059,
        0.4349778510669567,
        0.4609644323497585,
        0.487168101166931,
        0.5135479436001795,
        0.5400627706570191,
        0.5666711825825005,
        0.5933316335000105,
        0.6200024962802276,
        0.6466421275369428,
        0.6732089326482623,
        0.6996614307016749,
        0.7259583192615704,
        0.7520585388580914,
        0.7779213370966209,
        0.8035063322878071,
        0.8287735764987814,
        0.8536836179271107,
        0.8781975625001044,
        0.9022771346032928,
        0.9258847368432529,
        0.9489835087514785,
        0.9715373843376243,
        0.9935111484022685,
        1.0148704915212674,
        1.0355820636158466,
        1.055613526024792,
        1.0749336019974303,
        1.093512125528561,
        1.1113200884590935,
        1.1283296857688445,
        1.1445143589907754,
        1.159848837678886,
        1.174309178865018,
        1.187872804442954,
        1.2005185364214546,
        1.2122266299911726,
        1.222978804353834,
        1.2327582712655314,
        1.241549761249575,
        1.2493395474379667,
        1.2561154670042773,
        1.2618669401544536,
        1.2665849866459125,
        1.270262239809124,
        1.2728929580497894,
        1.2744730338136612,
        1.275
      ],
      "y": [
        1.9,
        1.926666958172917,
        1.9532922790562055,
        1.9798343903719218,
        2.006251849763985,
        2.032503409505495,
        2.058548080902164,
        2.0843451982912935,
        2.1098544825363836,
        2.1350361039182193,
        2.1598507443242507,
        2.18425965863916,
        2.2082247352407562,
        2.231708555506752,
        2.2546744522394992,
        2.2770865669174656,
        2.2989099056840594,
        2.320110393986383,
        2.340654929778602,
        2.3605114352068597,
        2.379648906695039,
        2.398037463353166,
        2.415648393632871,
        2.432454200157067,
        2.448428642653835,
        2.4635467789274963,
        2.477785003802891,
        2.491121085982055,
        2.5035342027557537,
        2.51500497251567,
        2.5255154850164874,
        2.535049329340608,
        2.5435916195218553,
        2.551129017788142,
        2.5576497553868185,
        2.5631436509601824,
        2.5676021264424604,
        2.5710182204534404,
        2.5733865991678386,
        2.5747035646434364,
        2.5749670605949757,
        2.574176675604808,
        2.5723336437652713,
        2.5694408427518014,
        2.565502789329785,
        2.560525632302165,
        2.554517142908817,
        2.5474867026926766,
        2.5394452888515793,
        2.530405457098664,
        2.5203813220581197,
        2.509388535226877,
        2.49744426053665,
        2.484567147554496,
        2.4707773023637323,
        2.4560962561706714,
        2.440546931686198,
        2.4241536073346786,
        2.4069418793460837,
        2.388938621790513,
        2.370171944617523,
        2.3506711497657813,
        2.3304666854115657,
        2.3095900984275506,
        2.288073985126111,
        2.2659519403640522,
        2.2432585050882237,
        2.220029112403937,
        2.196300032250373,
        2.1721083147693814,
        2.1474917324560776,
        2.1224887211815804,
        2.0971383201799587,
        2.071480111093103,
        2.0455541561686896,
        2.0194009357077367,
        1.9930612848594207,
        1.9665763298618355,
        1.9399874238282573,
        1.9133360821791638,
        1.8866639178208362,
        1.860012576171743,
        1.8334236701381648,
        1.8069387151405794,
        1.7805990642922631,
        1.7544458438313106,
        1.7285198889068973,
        1.7028616798200413,
        1.6775112788184199,
        1.6525082675439224,
        1.627891685230619,
        1.6036999677496264,
        1.579970887596063,
        1.5567414949117762,
        1.534048059635948,
        1.5119260148738884,
        1.4904099015724492,
        1.4695333145884342,
        1.4493288502342185,
        1.4298280553824767,
        1.411061378209487,
        1.393058120653916,
        1.3758463926653215,
        1.3594530683138024,
        1.3439037438293284,
        1.3292226976362673,
        1.315432852445504,
        1.3025557394633505,
        1.2906114647731228,
        1.2796186779418801,
        1.2695945429013362,
        1.2605547111484208,
        1.2525132973073232,
        1.2454828570911831,
        1.2394743676978348,
        1.2344972106702148,
        1.2305591572481984,
        1.2276663562347285,
        1.2258233243951915,
        1.2250329394050241,
        1.2252964353565636,
        1.2266134008321612,
        1.2289817795465594,
        1.2323978735575394,
        1.2368563490398174,
        1.2423502446131813,
        1.2488709822118578,
        1.2564083804781445,
        1.2649506706593918,
        1.2744845149835122,
        1.2849950274843294,
        1.2964657972442466,
        1.308878914017945,
        1.322214996197109,
        1.3364532210725035,
        1.351571357346165,
        1.367545799842933,
        1.3843516063671286,
        1.4019625366468338,
        1.4203510933049606,
        1.43948856479314,
        1.4593450702213975,
        1.4798896060136169,
        1.5010900943159404,
        1.5229134330825345,
        1.5453255477605006,
        1.5682914444932474,
        1.5917752647592436,
        1.6157403413608398,
        1.6401492556757489,
        1.6649638960817805,
        1.6901455174636157,
        1.7156548017087057,
        1.741451919097836,
        1.7674965904945044,
        1.7937481502360146,
        1.8201656096280776,
        1.8467077209437939,
        1.8733330418270828,
        1.8999999999999997
      ],
      "hoverinfo": "skip",
      "line": {
        "color": "#1f3fbf",
        "width": 2
      }
    },
    {
      "type": "scatter",
      "mode": "lines",
      "x": [
        1.5,
        1.4992973784182146,
        1.4971906107330524,
        1.4936829864121652,
        1.4887799821945502,
        1.4824892535392715,
        1.4748206226723697,
        1.4657860632506226,
        1.4553996816661,
        1.4436776950207086,
        1.4306384058051123,
        1.4163021733215635,
        1.4006913818952724,
        1.383830405923939,
        1.365745571820024,
        1.3464651169051818,
        1.3260191453210337,
        1.304439581025126,
        1.281760117945458,
        1.2580161673714145,
        1.2332448026632405,
        1.2074847013663894,
        1.1807760848211286,
        1.1531606553616895,
        1.124681531203025,
        1.0953831791168325,
        1.0653113450019713,
        1.0345129824576704,
        1.0030361794710567,
        0.9709300833334727,
        0.9382448239028144,
        0.9050314353317086,
        0.8713417763837427,
        0.8372284494621609,
        0.8027447184774554,
        0.7679444256820942,
        0.7328819076022332,
        0.697611910197683,
        0.6621895033825903,
        0.6266699950403039,
        0.5911088446666809,
        0.5555615767766675,
        0.5200836942093587,
        0.4847305914669059,
        0.44955746822257514,
        0.4146192431330116,
        0.3799704680892756,
        0.345665243040541,
        0.3117571315234461,
        0.27829907702898987,
        0.2453433203375548,
        0.2129413179511318,
        0.181143661750097,
        0.15000000000000013,
        0.1195589598316883,
        0.08986807131581609,
        0.06097369325027968,
        0.03292094077646002,
        0.005753614937282325,
        -0.020485865712910778,
        -0.04575653133989799,
        -0.07001892479911143,
        -0.09323516324328374,
        -0.1153689972720181,
        -0.1363858675309222,
        -0.15625295867193978,
        -0.17493925059062,
        -0.1924155668603278,
        -0.20865462028777193,
        -0.22363105551871665,
        -0.23732148862735902,
        -0.24970454362755223,
        -0.26076088584887025,
        -0.2704732521254013,
        -0.27882647775013214,
        -0.28580752015283717,
        -0.291405479264504,
        -0.29561161453649776,
        -0.29841935858788926,
        -0.2998243274596418,
        -0.2998243274596418,
        -0.29841935858788937,
        -0.29561161453649776,
        -0.2914054792645041,
        -0.28580752015283717,
        -0.27882647775013225,
        -0.2704732521254015,
        -0.26076088584887025,
        -0.24970454362755223,
        -0.23732148862735913,
        -0.22363105551871676,
        -0.20865462028777182,
        -0.1924155668603278,
        -0.1749392505906201,
        -0.1562529586719399,
        -0.13638586753092208,
        -0.11536899727201799,
        -0.09323516324328385,
        -0.07001892479911165,
        -0.045756531339897766,
        -0.020485865712910667,
        0.005753614937282436,
        0.03292094077645957,
        0.060973693250279126,
        0.08986807131581587,
        0.11955895983168813,
        0.14999999999999958,
        0.18114366175009639,
        0.21294131795113164,
        0.2453433203375548,
        0.2782990770289895,
        0.3117571315234457,
        0.3456652430405412,
        0.3799704680892756,
        0.41461924313301135,
        0.4495574682225747,
        0.4847305914669061,
        0.5200836942093588,
        0.5555615767766673,
        0.5911088446666807,
        0.6266699950403034,
        0.6621895033825905,
        0.6976119101976831,
        0.7328819076022332,
        0.767944425682094,
        0.8027447184774552,
        0.8372284494621611,
        0.8713417763837429,
        0.9050314353317086,
        0.9382448239028142,
        0.9709300833334725,
        1.0030361794710572,
        1.0345129824576704,
        1.0653113450019713,
        1.0953831791168323,
        1.1246815312030245,
        1.15316065536169,
        1.1807760848211286,
        1.2074847013663894,
        1.2332448026632403,
        1.2580161673714145,
        1.2817601179454576,
        1.3044395810251261,
        1.3260191453210337,
        1.3464651169051813,
        1.3657455718200238,
        1.3838304059239388,
        1.4006913818952724,
        1.4163021733215633,
        1.4306384058051123,
        1.4436776950207086,
        1.4553996816661,
        1.465786063250622,
        1.4748206226723697,
        1.4824892535392715,
        1.4887799821945502,
        1.4936829864121652,
        1.4971906107330524,
        1.4992973784182146,
        1.5
      ],
      "y": [
        1.9,
        1.9355559442305559,
        1.9710563720749406,
        2.006445853829229,
        2.0416691330186465,
        2.0766712126739937,
        2.111397441202885,
        2.145793597721725,
        2.179805976715178,
        2.213381471890959,
        2.246467659099001,
        2.2790128781855468,
        2.3109663136543417,
        2.342278074009003,
        2.3728992696526654,
        2.402782089223287,
        2.4318798742454124,
        2.4601471919818443,
        2.4875399063714694,
        2.5140152469424795,
        2.5395318755933856,
        2.5640499511375543,
        2.5875311915104953,
        2.609938933542756,
        2.631238190205113,
        2.651395705236662,
        2.670380005070521,
        2.688161447976073,
        2.7047122703410045,
        2.720006630020894,
        2.73402064668865,
        2.7467324391208106,
        2.7581221593624736,
        2.768172023717523,
        2.776866340515758,
        2.7841915346135764,
        2.7901361685899477,
        2.7946909606045875,
        2.7978487988904517,
        2.799604752857915,
        2.799956080793301,
        2.7989022341397445,
        2.796444858353695,
        2.7925877903357352,
        2.7873370524397134,
        2.7807008430695537,
        2.772689523878422,
        2.7633156035902355,
        2.752593718468772,
        2.740540609464885,
        2.727175096077493,
        2.712518046969169,
        2.6965923473821993,
        2.679422863405995,
        2.6610364031516434,
        2.6414616748942286,
        2.6207292422482635,
        2.598871476446238,
        2.5759225057947783,
        2.5519181623873504,
        2.5268959261566972,
        2.5008948663543755,
        2.4739555805487545,
        2.446120131236734,
        2.4174319801681485,
        2.3879359204854027,
        2.3576780067842984,
        2.3267054832052496,
        2.2950667096671644,
        2.262811086359175,
        2.2299889766081034,
        2.196651628242107,
        2.1628510935732783,
        2.1286401481241373,
        2.0940722082249192,
        2.0592012476103156,
        2.024081713145894,
        1.9887684398157806,
        1.953316565104343,
        1.9177814429055517,
        1.8822185570944483,
        1.8466834348956573,
        1.81123156018422,
        1.775918286854106,
        1.7407987523896842,
        1.7059277917750808,
        1.671359851875863,
        1.6371489064267217,
        1.6033483717578931,
        1.5700110233918965,
        1.5371889136408252,
        1.5049332903328354,
        1.4732945167947507,
        1.4423219932157019,
        1.4120640795145973,
        1.3825680198318513,
        1.3538798687632658,
        1.3260444194512457,
        1.2991051336456247,
        1.2731040738433024,
        1.2480818376126495,
        1.2240774942052215,
        1.2011285235537619,
        1.1792707577517365,
        1.1585383251057715,
        1.1389635968483565,
        1.1205771365940054,
        1.1034076526178007,
        1.0874819530308306,
        1.0728249039225068,
        1.059459390535115,
        1.0474062815312277,
        1.0366843964097643,
        1.0273104761215777,
        1.0192991569304464,
        1.0126629475602866,
        1.0074122096642646,
        1.0035551416463047,
        1.0010977658602553,
        1.0000439192066988,
        1.000395247142085,
        1.0021512011095481,
        1.0053090393954123,
        1.0098638314100523,
        1.0158084653864234,
        1.0231336594842417,
        1.0318279762824771,
        1.0418778406375262,
        1.053267560879189,
        1.0659793533113497,
        1.079993369979106,
        1.0952877296589953,
        1.1118385520239267,
        1.1296199949294787,
        1.148604294763338,
        1.1687618097948866,
        1.190061066457244,
        1.2124688084895048,
        1.2359500488624453,
        1.2604681244066143,
        1.28598475305752,
        1.31246009362853,
        1.3398528080181558,
        1.3681201257545874,
        1.3972179107767126,
        1.427100730347334,
        1.4577219259909968,
        1.4890336863456584,
        1.520987121814453,
        1.5535323409009985,
        1.5866185281090406,
        1.6201940232848213,
        1.654206402278274,
        1.6886025587971145,
        1.723328787326006,
        1.7583308669813529,
        1.7935541461707702,
        1.8289436279250586,
        1.8644440557694437,
        1.8999999999999997
      ],
      "hoverinfo": "skip",
      "line": {
        "color": "#1f3fbf",
        "width": 2
      }
    },
    {
      "type": "scatter",
      "mode": "markers",
      "x": [
        0.6
      ],
      "y": [
        1.9
      ],
      "marker": {
        "color": "#1f3fbf",
        "size": 8
      },
      "hoverinfo": "skip"
    },
    {
      "type": "scatter",
      "mode": "markers",
      "x": [
        0.32898176885661234
      ],
      "y": [
        1.0417756013792725
      ],
      "marker": {
        "color": "#111111",
        "size": 9
      },
      "hoverinfo": "skip"
    },
    {
      "type": "scatter",
      "mode": "lines",
      "x": [
        1.2291796067500629,
        0,
        -1.2291796067500629,
        0,
        1.2291796067500629
      ],
      "y": [
        0,
        1.2291796067500629,
        0,
        -1.2291796067500629,
        0
      ],
      "hoverinfo": "skip",
      "xaxis": "x2",
      "yaxis": "y2",
      "fill": "toself",
      "fillcolor": "rgba(255,165,0,0.55)",
      "line": {
        "color": "#e08a00",
        "width": 2
      }
    },
    {
      "type": "scatter",
      "mode": "lines",
      "x": [
        1.05,
        1.0496486892091073,
        1.0485953053665262,
        1.0468414932060826,
        1.0443899910972751,
        1.0412446267696356,
        1.0374103113361848,
        1.0328930316253113,
        1.02769984083305,
        1.0218388475103544,
        1.0153192029025562,
        1.0081510866607817,
        1.0003456909476363,
        0.9919152029619696,
        0.9828727859100119,
        0.9732325584525908,
        0.9630095726605168,
        0.9522197905125629,
        0.9408800589727291,
        0.9290080836857073,
        0.9166224013316202,
        0.9037423506831948,
        0.8903880424105644,
        0.8765803276808448,
        0.8623407656015125,
        0.8476915895584162,
        0.8326556725009857,
        0.8172564912288351,
        0.8015180897355283,
        0.7854650416667364,
        0.7691224119514072,
        0.7525157176658542,
        0.7356708881918713,
        0.7186142247310804,
        0.7013723592387278,
        0.683972212841047,
        0.6664409538011166,
        0.6488059550988414,
        0.6310947516912951,
        0.613334997520152,
        0.5955544223333404,
        0.5777807883883338,
        0.5600418471046793,
        0.5423652957334529,
        0.5247787341112875,
        0.5073096215665057,
        0.4899852340446378,
        0.4728326215202705,
        0.45587856576172303,
        0.4391495385144949,
        0.4226716601687774,
        0.4064706589755659,
        0.3905718308750485,
        0.37500000000000006,
        0.35977947991584414,
        0.34493403565790803,
        0.33048684662513983,
        0.31646047038823,
        0.30287680746864115,
        0.2897570671435446,
        0.277121734330051,
        0.2649905376004443,
        0.2533824183783581,
        0.24231550136399094,
        0.2318070662345389,
        0.2218735206640301,
        0.21253037470469,
        0.2037922165698361,
        0.19567268985611402,
        0.18818447224064166,
        0.18133925568632048,
        0.17514772818622387,
        0.16961955707556486,
        0.16476337393729934,
        0.16058676112493392,
        0.1570962399235814,
        0.154297260367748,
        0.1521941927317511,
        0.15079032070605536,
        0.15008783627017908,
        0.15008783627017908,
        0.1507903207060553,
        0.1521941927317511,
        0.15429726036774793,
        0.1570962399235814,
        0.16058676112493386,
        0.16476337393729923,
        0.16961955707556486,
        0.17514772818622387,
        0.18133925568632042,
        0.1881844722406416,
        0.19567268985611408,
        0.2037922165698361,
        0.21253037470468994,
        0.22187352066403004,
        0.23180706623453895,
        0.242315501363991,
        0.25338241837835807,
        0.26499053760044416,
        0.2771217343300511,
        0.28975706714354466,
        0.3028768074686412,
        0.3164604703882298,
        0.33048684662513955,
        0.3449340356579079,
        0.359779479915844,
        0.3749999999999998,
        0.3905718308750482,
        0.4064706589755658,
        0.4226716601687774,
        0.43914953851449473,
        0.4558785657617228,
        0.4728326215202706,
        0.4899852340446378,
        0.5073096215665056,
        0.5247787341112873,
        0.542365295733453,
        0.5600418471046794,
        0.5777807883883337,
        0.5955544223333403,
        0.6133349975201517,
        0.6310947516912953,
        0.6488059550988415,
        0.6664409538011166,
        0.6839722128410469,
        0.7013723592387276,
        0.7186142247310806,
        0.7356708881918714,
        0.7525157176658542,
        0.7691224119514071,
        0.7854650416667363,
        0.8015180897355285,
        0.8172564912288353,
        0.8326556725009857,
        0.8476915895584162,
        0.8623407656015123,
        0.8765803276808449,
        0.8903880424105644,
        0.9037423506831948,
        0.9166224013316202,
        0.9290080836857072,
        0.9408800589727289,
        0.952219790512563,
        0.9630095726605168,
        0.9732325584525907,
        0.9828727859100119,
        0.9919152029619693,
        1.0003456909476363,
        1.0081510866607817,
        1.015319202902556,
        1.0218388475103544,
        1.02769984083305,
        1.032893031625311,
        1.0374103113361848,
        1.0412446267696356,
        1.0443899910972751,
        1.0468414932060826,
        1.0485953053665262,
        1.0496486892091073,
        1.05
      ],
      "y": [
        1.9,
        1.917777972115278,
        1.9355281860374702,
        1.9532229269146146,
        1.9708345665093232,
        1.9883356063369968,
        2.0056987206014427,
        2.0228967988608626,
        2.039902988357589,
        2.0566907359454794,
        2.0732338295495008,
        2.0895064390927733,
        2.105483156827171,
        2.121139037004501,
        2.1364496348263327,
        2.1513910446116435,
        2.1659399371227064,
        2.180073595990922,
        2.1937699531857344,
        2.20700762347124,
        2.2197659377966925,
        2.2320249755687773,
        2.2437655957552476,
        2.254969466771378,
        2.2656190951025565,
        2.2756978526183307,
        2.2851900025352605,
        2.2940807239880368,
        2.3023561351705024,
        2.3100033150104466,
        2.317010323344325,
        2.3233662195604055,
        2.329061079681237,
        2.334086011858761,
        2.338433170257879,
        2.3420957673067884,
        2.3450680842949736,
        2.3473454803022937,
        2.3489243994452256,
        2.3498023764289573,
        2.3499780403966506,
        2.349451117069872,
        2.3482224291768476,
        2.3462938951678676,
        2.3436685262198567,
        2.340350421534777,
        2.3363447619392113,
        2.3316578017951177,
        2.326296859234386,
        2.3202703047324422,
        2.3135875480387464,
        2.306259023484585,
        2.2982961736911,
        2.2897114317029974,
        2.2805182015758216,
        2.2707308374471142,
        2.2603646211241317,
        2.249435738223119,
        2.237961252897389,
        2.225959081193675,
        2.2134479630783486,
        2.2004474331771875,
        2.186977790274377,
        2.1730600656183667,
        2.158715990084074,
        2.1439679602427013,
        2.128839003392149,
        2.1133527416026245,
        2.097533354833582,
        2.0814055431795873,
        2.064994488304052,
        2.0483258141210534,
        2.031425546786639,
        2.0143200740620686,
        1.9970361041124596,
        1.9796006238051578,
        1.962040856572947,
        1.9443842199078902,
        1.9266582825521714,
        1.908890721452776,
        1.891109278547224,
        1.8733417174478286,
        1.8556157800921098,
        1.8379591434270528,
        1.820399376194842,
        1.8029638958875402,
        1.7856799259379315,
        1.768574453213361,
        1.7516741858789464,
        1.7350055116959482,
        1.7185944568204126,
        1.7024666451664177,
        1.6866472583973753,
        1.671160996607851,
        1.6560320397572985,
        1.6412840099159256,
        1.6269399343816329,
        1.6130222097256228,
        1.5995525668228123,
        1.5865520369216513,
        1.5740409188063247,
        1.5620387471026107,
        1.550564261776881,
        1.539635378875868,
        1.5292691625528856,
        1.5194817984241782,
        1.5102885682970026,
        1.5017038263089004,
        1.4937409765154153,
        1.4864124519612534,
        1.4797296952675576,
        1.4737031407656138,
        1.468342198204882,
        1.4636552380607888,
        1.459649578465223,
        1.4563314737801432,
        1.4537061048321323,
        1.4517775708231522,
        1.4505488829301276,
        1.4500219596033492,
        1.4501976235710425,
        1.451075600554774,
        1.452654519697706,
        1.4549319157050262,
        1.4579042326932117,
        1.4615668297421207,
        1.4659139881412386,
        1.470938920318763,
        1.4766337804395944,
        1.482989676655675,
        1.489996684989553,
        1.4976438648294976,
        1.5059192760119633,
        1.5148099974647393,
        1.524302147381669,
        1.5343809048974433,
        1.5450305332286218,
        1.5562344042447522,
        1.5679750244312225,
        1.580234062203307,
        1.59299237652876,
        1.606230046814265,
        1.6199264040090777,
        1.6340600628772937,
        1.6486089553883563,
        1.663550365173667,
        1.6788609629954983,
        1.694516843172829,
        1.7104935609072265,
        1.726766170450499,
        1.7433092640545202,
        1.7600970116424106,
        1.777103201139137,
        1.7943012793985573,
        1.811664393663003,
        1.8291654334906764,
        1.846777073085385,
        1.8644718139625291,
        1.882222027884722,
        1.9
      ],
      "hoverinfo": "skip",
      "xaxis": "x2",
      "yaxis": "y2",
      "line": {
        "color": "#1f3fbf",
        "width": 2
      }
    },
    {
      "type": "scatter",
      "mode": "lines",
      "x": [
        1.275,
        1.2744730338136612,
        1.2728929580497894,
        1.270262239809124,
        1.2665849866459127,
        1.2618669401544538,
        1.2561154670042773,
        1.249339547437967,
        1.241549761249575,
        1.2327582712655316,
        1.222978804353834,
        1.2122266299911728,
        1.2005185364214546,
        1.1878728044429543,
        1.174309178865018,
        1.1598488376788862,
        1.1445143589907754,
        1.1283296857688443,
        1.1113200884590935,
        1.093512125528561,
        1.0749336019974303,
        1.055613526024792,
        1.0355820636158466,
        1.0148704915212672,
        0.9935111484022687,
        0.9715373843376243,
        0.9489835087514785,
        0.9258847368432528,
        0.9022771346032925,
        0.8781975625001046,
        0.8536836179271108,
        0.8287735764987814,
        0.803506332287807,
        0.7779213370966207,
        0.7520585388580916,
        0.7259583192615706,
        0.6996614307016749,
        0.6732089326482622,
        0.6466421275369427,
        0.6200024962802279,
        0.5933316335000107,
        0.5666711825825006,
        0.540062770657019,
        0.5135479436001794,
        0.4871681011669313,
        0.46096443234975865,
        0.43497785106695674,
        0.40924893228040576,
        0.38381784864258456,
        0.3587243077717424,
        0.3340074902531661,
        0.30970598846334885,
        0.2858577463125727,
        0.26250000000000007,
        0.23966921987376621,
        0.217401053486862,
        0.1957302699377097,
        0.174690705582345,
        0.1543152112029617,
        0.13463560071531688,
        0.11568260149507648,
        0.0974858064006664,
        0.08007362756753711,
        0.06347325204598642,
        0.047710599351808325,
        0.032810280996045105,
        0.01879556205703492,
        0.005688324854754123,
        -0.0064909652158289255,
        -0.01772329163903752,
        -0.02799111647051933,
        -0.037278407720664264,
        -0.04557066438665269,
        -0.052854939094051034,
        -0.05911985831259914,
        -0.06435564011462791,
        -0.06855410944837803,
        -0.0717087109023733,
        -0.07381451894091695,
        -0.07486824559473138,
        -0.07486824559473138,
        -0.07381451894091706,
        -0.0717087109023733,
        -0.06855410944837814,
        -0.06435564011462791,
        -0.05911985831259925,
        -0.052854939094051145,
        -0.04557066438665269,
        -0.037278407720664264,
        -0.02799111647051944,
        -0.01772329163903763,
        -0.0064909652158288145,
        0.005688324854754123,
        0.01879556205703492,
        0.032810280996044994,
        0.047710599351808436,
        0.06347325204598653,
        0.08007362756753711,
        0.09748580640066618,
        0.11568260149507664,
        0.134635600715317,
        0.15431521120296177,
        0.17469070558234467,
        0.1957302699377093,
        0.2174010534868619,
        0.23966921987376605,
        0.2624999999999997,
        0.28585774631257227,
        0.3097059884633487,
        0.3340074902531661,
        0.35872430777174213,
        0.3838178486425843,
        0.4092489322804059,
        0.4349778510669567,
        0.4609644323497585,
        0.487168101166931,
        0.5135479436001795,
        0.5400627706570191,
        0.5666711825825005,
        0.5933316335000105,
        0.6200024962802276,
        0.6466421275369428,
        0.6732089326482623,
        0.6996614307016749,
        0.7259583192615704,
        0.7520585388580914,
        0.7779213370966209,
        0.8035063322878071,
        0.8287735764987814,
        0.8536836179271107,
        0.8781975625001044,
        0.9022771346032928,
        0.9258847368432529,
        0.9489835087514785,
        0.9715373843376243,
        0.9935111484022685,
        1.0148704915212674,
        1.0355820636158466,
        1.055613526024792,
        1.0749336019974303,
        1.093512125528561,
        1.1113200884590935,
        1.1283296857688445,
        1.1445143589907754,
        1.159848837678886,
        1.174309178865018,
        1.187872804442954,
        1.2005185364214546,
        1.2122266299911726,
        1.222978804353834,
        1.2327582712655314,
        1.241549761249575,
        1.2493395474379667,
        1.2561154670042773,
        1.2618669401544536,
        1.2665849866459125,
        1.270262239809124,
        1.2728929580497894,
        1.2744730338136612,
        1.275
      ],
      "y": [
        1.9,
        1.926666958172917,
        1.9532922790562055,
        1.9798343903719218,
        2.006251849763985,
        2.032503409505495,
        2.058548080902164,
        2.0843451982912935,
        2.1098544825363836,
        2.1350361039182193,
        2.1598507443242507,
        2.18425965863916,
        2.2082247352407562,
        2.231708555506752,
        2.2546744522394992,
        2.2770865669174656,
        2.2989099056840594,
        2.320110393986383,
        2.340654929778602,
        2.3605114352068597,
        2.379648906695039,
        2.398037463353166,
        2.415648393632871,
        2.432454200157067,
        2.448428642653835,
        2.4635467789274963,
        2.477785003802891,
        2.491121085982055,
        2.5035342027557537,
        2.51500497251567,
        2.5255154850164874,
        2.535049329340608,
        2.5435916195218553,
        2.551129017788142,
        2.5576497553868185,
        2.5631436509601824,
        2.5676021264424604,
        2.5710182204534404,
        2.5733865991678386,
        2.5747035646434364,
        2.5749670605949757,
        2.574176675604808,
        2.5723336437652713,
        2.5694408427518014,
        2.565502789329785,
        2.560525632302165,
        2.554517142908817,
        2.5474867026926766,
        2.5394452888515793,
        2.530405457098664,
        2.5203813220581197,
        2.509388535226877,
        2.49744426053665,
        2.484567147554496,
        2.4707773023637323,
        2.4560962561706714,
        2.440546931686198,
        2.4241536073346786,
        2.4069418793460837,
        2.388938621790513,
        2.370171944617523,
        2.3506711497657813,
        2.3304666854115657,
        2.3095900984275506,
        2.288073985126111,
        2.2659519403640522,
        2.2432585050882237,
        2.220029112403937,
        2.196300032250373,
        2.1721083147693814,
        2.1474917324560776,
        2.1224887211815804,
        2.0971383201799587,
        2.071480111093103,
        2.0455541561686896,
        2.0194009357077367,
        1.9930612848594207,
        1.9665763298618355,
        1.9399874238282573,
        1.9133360821791638,
        1.8866639178208362,
        1.860012576171743,
        1.8334236701381648,
        1.8069387151405794,
        1.7805990642922631,
        1.7544458438313106,
        1.7285198889068973,
        1.7028616798200413,
        1.6775112788184199,
        1.6525082675439224,
        1.627891685230619,
        1.6036999677496264,
        1.579970887596063,
        1.5567414949117762,
        1.534048059635948,
        1.5119260148738884,
        1.4904099015724492,
        1.4695333145884342,
        1.4493288502342185,
        1.4298280553824767,
        1.411061378209487,
        1.393058120653916,
        1.3758463926653215,
        1.3594530683138024,
        1.3439037438293284,
        1.3292226976362673,
        1.315432852445504,
        1.3025557394633505,
        1.2906114647731228,
        1.2796186779418801,
        1.2695945429013362,
        1.2605547111484208,
        1.2525132973073232,
        1.2454828570911831,
        1.2394743676978348,
        1.2344972106702148,
        1.2305591572481984,
        1.2276663562347285,
        1.2258233243951915,
        1.2250329394050241,
        1.2252964353565636,
        1.2266134008321612,
        1.2289817795465594,
        1.2323978735575394,
        1.2368563490398174,
        1.2423502446131813,
        1.2488709822118578,
        1.2564083804781445,
        1.2649506706593918,
        1.2744845149835122,
        1.2849950274843294,
        1.2964657972442466,
        1.308878914017945,
        1.322214996197109,
        1.3364532210725035,
        1.351571357346165,
        1.367545799842933,
        1.3843516063671286,
        1.4019625366468338,
        1.4203510933049606,
        1.43948856479314,
        1.4593450702213975,
        1.4798896060136169,
        1.5010900943159404,
        1.5229134330825345,
        1.5453255477605006,
        1.5682914444932474,
        1.5917752647592436,
        1.6157403413608398,
        1.6401492556757489,
        1.6649638960817805,
        1.6901455174636157,
        1.7156548017087057,
        1.741451919097836,
        1.7674965904945044,
        1.7937481502360146,
        1.8201656096280776,
        1.8467077209437939,
        1.8733330418270828,
        1.8999999999999997
      ],
      "hoverinfo": "skip",
      "xaxis": "x2",
      "yaxis": "y2",
      "line": {
        "color": "#1f3fbf",
        "width": 2
      }
    },
    {
      "type": "scatter",
      "mode": "lines",
      "x": [
        1.5,
        1.4992973784182146,
        1.4971906107330524,
        1.4936829864121652,
        1.4887799821945502,
        1.4824892535392715,
        1.4748206226723697,
        1.4657860632506226,
        1.4553996816661,
        1.4436776950207086,
        1.4306384058051123,
        1.4163021733215635,
        1.4006913818952724,
        1.383830405923939,
        1.365745571820024,
        1.3464651169051818,
        1.3260191453210337,
        1.304439581025126,
        1.281760117945458,
        1.2580161673714145,
        1.2332448026632405,
        1.2074847013663894,
        1.1807760848211286,
        1.1531606553616895,
        1.124681531203025,
        1.0953831791168325,
        1.0653113450019713,
        1.0345129824576704,
        1.0030361794710567,
        0.9709300833334727,
        0.9382448239028144,
        0.9050314353317086,
        0.8713417763837427,
        0.8372284494621609,
        0.8027447184774554,
        0.7679444256820942,
        0.7328819076022332,
        0.697611910197683,
        0.6621895033825903,
        0.6266699950403039,
        0.5911088446666809,
        0.5555615767766675,
        0.5200836942093587,
        0.4847305914669059,
        0.44955746822257514,
        0.4146192431330116,
        0.3799704680892756,
        0.345665243040541,
        0.3117571315234461,
        0.27829907702898987,
        0.2453433203375548,
        0.2129413179511318,
        0.181143661750097,
        0.15000000000000013,
        0.1195589598316883,
        0.08986807131581609,
        0.06097369325027968,
        0.03292094077646002,
        0.005753614937282325,
        -0.020485865712910778,
        -0.04575653133989799,
        -0.07001892479911143,
        -0.09323516324328374,
        -0.1153689972720181,
        -0.1363858675309222,
        -0.15625295867193978,
        -0.17493925059062,
        -0.1924155668603278,
        -0.20865462028777193,
        -0.22363105551871665,
        -0.23732148862735902,
        -0.24970454362755223,
        -0.26076088584887025,
        -0.2704732521254013,
        -0.27882647775013214,
        -0.28580752015283717,
        -0.291405479264504,
        -0.29561161453649776,
        -0.29841935858788926,
        -0.2998243274596418,
        -0.2998243274596418,
        -0.29841935858788937,
        -0.29561161453649776,
        -0.2914054792645041,
        -0.28580752015283717,
        -0.27882647775013225,
        -0.2704732521254015,
        -0.26076088584887025,
        -0.24970454362755223,
        -0.23732148862735913,
        -0.22363105551871676,
        -0.20865462028777182,
        -0.1924155668603278,
        -0.1749392505906201,
        -0.1562529586719399,
        -0.13638586753092208,
        -0.11536899727201799,
        -0.09323516324328385,
        -0.07001892479911165,
        -0.045756531339897766,
        -0.020485865712910667,
        0.005753614937282436,
        0.03292094077645957,
        0.060973693250279126,
        0.08986807131581587,
        0.11955895983168813,
        0.14999999999999958,
        0.18114366175009639,
        0.21294131795113164,
        0.2453433203375548,
        0.2782990770289895,
        0.3117571315234457,
        0.3456652430405412,
        0.3799704680892756,
        0.41461924313301135,
        0.4495574682225747,
        0.4847305914669061,
        0.5200836942093588,
        0.5555615767766673,
        0.5911088446666807,
        0.6266699950403034,
        0.6621895033825905,
        0.6976119101976831,
        0.7328819076022332,
        0.767944425682094,
        0.8027447184774552,
        0.8372284494621611,
        0.8713417763837429,
        0.9050314353317086,
        0.9382448239028142,
        0.9709300833334725,
        1.0030361794710572,
        1.0345129824576704,
        1.0653113450019713,
        1.0953831791168323,
        1.1246815312030245,
        1.15316065536169,
        1.1807760848211286,
        1.2074847013663894,
        1.2332448026632403,
        1.2580161673714145,
        1.2817601179454576,
        1.3044395810251261,
        1.3260191453210337,
        1.3464651169051813,
        1.3657455718200238,
        1.3838304059239388,
        1.4006913818952724,
        1.4163021733215633,
        1.4306384058051123,
        1.4436776950207086,
        1.4553996816661,
        1.465786063250622,
        1.4748206226723697,
        1.4824892535392715,
        1.4887799821945502,
        1.4936829864121652,
        1.4971906107330524,
        1.4992973784182146,
        1.5
      ],
      "y": [
        1.9,
        1.9355559442305559,
        1.9710563720749406,
        2.006445853829229,
        2.0416691330186465,
        2.0766712126739937,
        2.111397441202885,
        2.145793597721725,
        2.179805976715178,
        2.213381471890959,
        2.246467659099001,
        2.2790128781855468,
        2.3109663136543417,
        2.342278074009003,
        2.3728992696526654,
        2.402782089223287,
        2.4318798742454124,
        2.4601471919818443,
        2.4875399063714694,
        2.5140152469424795,
        2.5395318755933856,
        2.5640499511375543,
        2.5875311915104953,
        2.609938933542756,
        2.631238190205113,
        2.651395705236662,
        2.670380005070521,
        2.688161447976073,
        2.7047122703410045,
        2.720006630020894,
        2.73402064668865,
        2.7467324391208106,
        2.7581221593624736,
        2.768172023717523,
        2.776866340515758,
        2.7841915346135764,
        2.7901361685899477,
        2.7946909606045875,
        2.7978487988904517,
        2.799604752857915,
        2.799956080793301,
        2.7989022341397445,
        2.796444858353695,
        2.7925877903357352,
        2.7873370524397134,
        2.7807008430695537,
        2.772689523878422,
        2.7633156035902355,
        2.752593718468772,
        2.740540609464885,
        2.727175096077493,
        2.712518046969169,
        2.6965923473821993,
        2.679422863405995,
        2.6610364031516434,
        2.6414616748942286,
        2.6207292422482635,
        2.598871476446238,
        2.5759225057947783,
        2.5519181623873504,
        2.5268959261566972,
        2.5008948663543755,
        2.4739555805487545,
        2.446120131236734,
        2.4174319801681485,
        2.3879359204854027,
        2.3576780067842984,
        2.3267054832052496,
        2.2950667096671644,
        2.262811086359175,
        2.2299889766081034,
        2.196651628242107,
        2.1628510935732783,
        2.1286401481241373,
        2.0940722082249192,
        2.0592012476103156,
        2.024081713145894,
        1.9887684398157806,
        1.953316565104343,
        1.9177814429055517,
        1.8822185570944483,
        1.8466834348956573,
        1.81123156018422,
        1.775918286854106,
        1.7407987523896842,
        1.7059277917750808,
        1.671359851875863,
        1.6371489064267217,
        1.6033483717578931,
        1.5700110233918965,
        1.5371889136408252,
        1.5049332903328354,
        1.4732945167947507,
        1.4423219932157019,
        1.4120640795145973,
        1.3825680198318513,
        1.3538798687632658,
        1.3260444194512457,
        1.2991051336456247,
        1.2731040738433024,
        1.2480818376126495,
        1.2240774942052215,
        1.2011285235537619,
        1.1792707577517365,
        1.1585383251057715,
        1.1389635968483565,
        1.1205771365940054,
        1.1034076526178007,
        1.0874819530308306,
        1.0728249039225068,
        1.059459390535115,
        1.0474062815312277,
        1.0366843964097643,
        1.0273104761215777,
        1.0192991569304464,
        1.0126629475602866,
        1.0074122096642646,
        1.0035551416463047,
        1.0010977658602553,
        1.0000439192066988,
        1.000395247142085,
        1.0021512011095481,
        1.0053090393954123,
        1.0098638314100523,
        1.0158084653864234,
        1.0231336594842417,
        1.0318279762824771,
        1.0418778406375262,
        1.053267560879189,
        1.0659793533113497,
        1.079993369979106,
        1.0952877296589953,
        1.1118385520239267,
        1.1296199949294787,
        1.148604294763338,
        1.1687618097948866,
        1.190061066457244,
        1.2124688084895048,
        1.2359500488624453,
        1.2604681244066143,
        1.28598475305752,
        1.31246009362853,
        1.3398528080181558,
        1.3681201257545874,
        1.3972179107767126,
        1.427100730347334,
        1.4577219259909968,
        1.4890336863456584,
        1.520987121814453,
        1.5535323409009985,
        1.5866185281090406,
        1.6201940232848213,
        1.654206402278274,
        1.6886025587971145,
        1.723328787326006,
        1.7583308669813529,
        1.7935541461707702,
        1.8289436279250586,
        1.8644440557694437,
        1.8999999999999997
      ],
      "hoverinfo": "skip",
      "xaxis": "x2",
      "yaxis": "y2",
      "line": {
        "color": "#1f3fbf",
        "width": 2
      }
    },
    {
      "type": "scatter",
      "mode": "markers",
      "x": [
        0.6
      ],
      "y": [
        1.9
      ],
      "marker": {
        "color": "#1f3fbf",
        "size": 8
      },
      "hoverinfo": "skip",
      "xaxis": "x2",
      "yaxis": "y2"
    },
    {
      "type": "scatter",
      "mode": "markers",
      "x": [
        0.0
      ],
      "y": [
        1.2291796067500629
      ],
      "marker": {
        "color": "#111111",
        "size": 9
      },
      "hoverinfo": "skip",
      "xaxis": "x2",
      "yaxis": "y2"
    }
  ],
  "layout": {
    "margin": {
      "l": 10,
      "r": 10,
      "t": 66,
      "b": 24
    },
    "height": 470,
    "paper_bgcolor": "white",
    "plot_bgcolor": "white",
    "showlegend": false,
    "xaxis": {
      "range": [
        -1.6,
        2.1
      ],
      "showgrid": false,
      "zeroline": false,
      "showline": false,
      "showticklabels": false,
      "ticks": "",
      "fixedrange": true,
      "domain": [
        0,
        0.46
      ]
    },
    "yaxis": {
      "range": [
        -1.3,
        3.0
      ],
      "showgrid": false,
      "zeroline": false,
      "showline": false,
      "showticklabels": false,
      "ticks": "",
      "fixedrange": true,
      "domain": [
        0,
        1
      ],
      "anchor": "x",
      "scaleanchor": "x",
      "scaleratio": 1
    },
    "xaxis2": {
      "range": [
        -1.6,
        2.1
      ],
      "showgrid": false,
      "zeroline": false,
      "showline": false,
      "showticklabels": false,
      "ticks": "",
      "fixedrange": true,
      "domain": [
        0.54,
        1
      ]
    },
    "yaxis2": {
      "range": [
        -1.3,
        3.0
      ],
      "showgrid": false,
      "zeroline": false,
      "showline": false,
      "showticklabels": false,
      "ticks": "",
      "fixedrange": true,
      "domain": [
        0,
        1
      ],
      "anchor": "x2",
      "scaleanchor": "x2",
      "scaleratio": 1
    },
    "shapes": [
      {
        "type": "line",
        "xref": "x",
        "yref": "y",
        "x0": -1.6,
        "y0": 0,
        "x1": 0,
        "y1": 0,
        "line": {
          "color": "#333333",
          "width": 1.6
        }
      },
      {
        "type": "line",
        "xref": "x2",
        "yref": "y2",
        "x0": -1.6,
        "y0": 0,
        "x1": 0,
        "y1": 0,
        "line": {
          "color": "#333333",
          "width": 1.6
        }
      }
    ],
    "annotations": [
      {
        "x": 2.0500000000000003,
        "y": 0,
        "xref": "x",
        "yref": "y",
        "ax": 0,
        "ay": 0,
        "axref": "x",
        "ayref": "y",
        "showarrow": true,
        "arrowhead": 2,
        "arrowsize": 1,
        "arrowwidth": 1.6,
        "arrowcolor": "#333333",
        "text": ""
      },
      {
        "x": 0,
        "y": 2.95,
        "xref": "x",
        "yref": "y",
        "ax": 0,
        "ay": 0,
        "axref": "x",
        "ayref": "y",
        "showarrow": true,
        "arrowhead": 2,
        "arrowsize": 1,
        "arrowwidth": 1.6,
        "arrowcolor": "#333333",
        "text": ""
      },
      {
        "x": 2.0500000000000003,
        "y": 0,
        "xref": "x2",
        "yref": "y2",
        "ax": 0,
        "ay": 0,
        "axref": "x2",
        "ayref": "y2",
        "showarrow": true,
        "arrowhead": 2,
        "arrowsize": 1,
        "arrowwidth": 1.6,
        "arrowcolor": "#333333",
        "text": ""
      },
      {
        "x": 0,
        "y": 2.95,
        "xref": "x2",
        "yref": "y2",
        "ax": 0,
        "ay": 0,
        "axref": "x2",
        "ayref": "y2",
        "showarrow": true,
        "arrowhead": 2,
        "arrowsize": 1,
        "arrowwidth": 1.6,
        "arrowcolor": "#333333",
        "text": ""
      },
      {
        "x": 2.1,
        "y": -0.32,
        "xref": "x",
        "yref": "y",
        "text": "w\u2081",
        "showarrow": false,
        "font": {
          "size": 20,
          "color": "#111"
        }
      },
      {
        "x": -0.42,
        "y": 2.45,
        "xref": "x",
        "yref": "y",
        "text": "w\u2082",
        "showarrow": false,
        "font": {
          "size": 20,
          "color": "#111"
        }
      },
      {
        "x": 2.1,
        "y": -0.32,
        "xref": "x2",
        "yref": "y2",
        "text": "w\u2081",
        "showarrow": false,
        "font": {
          "size": 20,
          "color": "#111"
        }
      },
      {
        "x": -0.42,
        "y": 2.45,
        "xref": "x2",
        "yref": "y2",
        "text": "w\u2082",
        "showarrow": false,
        "font": {
          "size": 20,
          "color": "#111"
        }
      },
      {
        "xref": "paper",
        "yref": "paper",
        "x": 0.23,
        "y": 1.09,
        "text": "Ridge",
        "showarrow": false,
        "font": {
          "size": 20,
          "color": "#111"
        }
      },
      {
        "xref": "paper",
        "yref": "paper",
        "x": 0.73,
        "y": 1.09,
        "text": "Lasso",
        "showarrow": false,
        "font": {
          "size": 20,
          "color": "#111"
        }
      },
      {
        "x": 0.6689817688566124,
        "y": 0.8617756013792726,
        "xref": "x",
        "yref": "y",
        "text": "w*",
        "showarrow": false,
        "font": {
          "size": 18,
          "color": "#111",
          "family": "serif"
        }
      },
      {
        "x": -0.5,
        "y": 1.249179606750063,
        "xref": "x2",
        "yref": "y2",
        "text": "w*",
        "showarrow": false,
        "font": {
          "size": 18,
          "color": "#111",
          "family": "serif"
        }
      }
    ]
  }
}
```

## Bayesian linear regression

### Bayesian approach

In the Bayesian view we formulate our knowledge about the world probabilistically:

1. Define a model that expresses our knowledge qualitatively, with some
   **unknown parameters**.
2. Capture assumptions about the unknown parameters by specifying a **prior
   distribution** before seeing the data.
3. Observe the data.
4. Compute the **posterior** distribution of the parameters given the data.
5. Use the posterior to make predictions (by averaging over it), examine and
   account for uncertainty, and make decisions by minimizing expected posterior
   loss.

### Posterior distribution

The posterior is obtained by combining the prior with the likelihood via Bayes'
rule:

$$
P(\text{parameters} \mid \text{data}) =
\frac{P(\text{data} \mid \text{parameters}) \, P(\text{parameters})}{P(\text{data})},
$$

or,

$$
p(w \mid \mathcal{D}) = \frac{p(\mathcal{D} \mid w) \, P(w)}{P(\mathcal{D})},
$$

where

- $p(w \mid \mathcal{D})$ is the **posterior** probability of the parameters $w$
  given the training data $\mathcal{D}$;
- $p(\mathcal{D} \mid w)$ is the **likelihood** of observing $\mathcal{D}$ given
  $w$;
- $P(w)$ is the **prior** probability over the parameters;
- $P(\mathcal{D}) = \int p(\mathcal{D} \mid w) \, P(w) \, dw$ is the **marginal
  likelihood** (normalizing constant).

In words: **posterior $\propto$ likelihood $\times$ prior**. The most probable
value of $w$ given the data is the **maximum a posteriori** (MAP) estimate, which
is the mode of the posterior.

### Bayesian linear regression

In the Bayesian approach the parameters are considered as drawn from some
distribution. Assuming a Gaussian likelihood, the
{% hoverdef "conjugate prior" %}A prior is conjugate to a likelihood when the resulting posterior belongs to the same distribution family as the prior. A Gaussian prior is conjugate to a Gaussian likelihood, so the posterior is also Gaussian.{% endhoverdef %}
is also Gaussian:

$$
p(w) = \mathcal{N}\left(w \mid w_0, S_0\right).
$$

Given the data $\mathcal{D}$, the posterior is still Gaussian:

$$
p(w \mid t, \Phi, \sigma^2) \propto
\mathcal{N}\left(w \mid w_0, S_0\right) \,
\mathcal{N}\left(t \mid \Phi w, \sigma^2 I_N\right)
= \mathcal{N}\left(w \mid w_N, S_N\right),
$$

with

$$
w_N = S_N \left( S_0^{-1} w_0 + \frac{\Phi^\top t}{\sigma^2} \right),
\qquad
S_N^{-1} = S_0^{-1} + \frac{\Phi^\top \Phi}{\sigma^2} .
$$

For sequential data, the posterior acts as the prior for the next iteration.

### Relation to ridge regression

In Gaussian distributions the mode coincides with the mean, so $w_N$ is the MAP
estimator. If the prior has infinite variance, $w_N$ reduces to the MLE estimator.
If $w_0 = 0$ and $S_0 = \tau^2 I$, then $w_N$ reduces to the ridge estimate with

$$
\lambda = \frac{\sigma^2}{\tau^2} .
$$

### Predictive distribution

We are interested in the **posterior predictive distribution**:

$$
\begin{aligned}
p(t \mid x, \mathcal{D}, \sigma^2)
&= \int \mathcal{N}\left(t \mid w^\top \varphi(x), \sigma^2\right) \,
        \mathcal{N}\left(w \mid w_N, S_N\right) \, dw \\
&= \mathcal{N}\left(t \mid w_N^\top \varphi(x), \sigma_N^2(x)\right),
\end{aligned}
$$

where

$$
\sigma_N^2(x) = \underbrace{\sigma^2}_{\substack{\text{noise in the} \\ \text{target values}}}
             + \underbrace{\varphi(x)^\top S_N \varphi(x)}_{\substack{\text{uncertainty associated} \\ \text{with parameter values}}} .
$$

As $N \to \infty$ the second term goes to zero, so the variance of the predictive
distribution arises only from the additive noise governed by $\sigma$.

In the interactive demo below the true function is sinusoidal,
$f(x) = \sin(2\pi x)$, and the observations are noisy samples from it. The model
assumes a simple **cubic polynomial basis** in the centered variable $u = 2x - 1$

$$
\varphi(x) = \bigl(1,\; u,\; u^2,\; u^3\bigr)^\top,
\qquad u = 2x - 1,
$$

together with the prior $w \sim \mathcal{N}(0, 0.6^2 I)$ and observation noise
$\sigma = 0.25$. Start at $N = 0$ to see the prior predictive distribution, then
drag the slider or press **Play** to add observations one at a time. The band is
the 95% posterior predictive interval ($\pm 2\sigma_N(x)$): it narrows as data
arrive, stays wider where no data have been seen, and never shrinks below the
observation-noise floor $\pm 2\sigma$. The cubic mean can follow the overall wave
shape, though it still smooths out some of the sinusoid's amplitude.

<div class="blr-demo" data-blr-demo data-initial-n="4">
  <p class="blr-basis">Model: cubic polynomial basis, $\varphi(x) = (1,\,u,\,u^2,\,u^3)^\top$, $u = 2x-1$</p>
  <ul class="blr-legend" aria-label="Legend">
    <li><span class="blr-swatch blr-swatch--mean" aria-hidden="true"></span>Predictive mean</li>
    <li><span class="blr-swatch blr-swatch--band" aria-hidden="true"></span>95% predictive interval</li>
    <li><span class="blr-swatch blr-swatch--true" aria-hidden="true"></span>True function sin(2πx)</li>
    <li><span class="blr-swatch blr-swatch--point" aria-hidden="true"></span>Observed data</li>
  </ul>
  <div class="blr-chart-wrap">
    <svg class="blr-chart" data-blr-chart viewBox="0 0 760 420" role="img" aria-labelledby="blr-chart-title blr-chart-desc">
      <title id="blr-chart-title">Bayesian linear regression predictive distribution</title>
      <desc id="blr-chart-desc" data-blr-desc>Posterior predictive mean and 95% interval with four observed data points.</desc>
    </svg>
  </div>
  <div class="blr-controls">
    <div class="blr-slider-row">
      <label for="blr-points">Observed data points</label>
      <output for="blr-points" data-blr-count>4</output>
    </div>
    <input class="blr-slider" id="blr-points" data-blr-slider type="range" min="0" max="16" step="1" value="4">
    <div class="blr-button-row">
      <button class="blr-btn blr-btn--primary" type="button" data-blr-play aria-pressed="false">
        <svg data-blr-icon-play viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M4 2.5v11l9-5.5-9-5.5Z"/></svg>
        <svg data-blr-icon-pause viewBox="0 0 16 16" aria-hidden="true" focusable="false" hidden><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z"/></svg>
        <span data-blr-play-label>Play</span>
      </button>
      <button class="blr-btn" type="button" data-blr-reset>Reset to prior</button>
      <button class="blr-btn" type="button" data-blr-new>New data set</button>
    </div>
  </div>
  <p class="blr-hint" data-blr-hint>The newest observation is highlighted with a ring. Notice how the interval narrows as data arrive and the cubic mean bends to follow the sinusoid. It never shrinks below the noise floor.</p>
</div>

<script defer src="{{ '/assets/js/bayesian-linear-regression.js' | relative_url | bust_file_cache }}"></script>

### Modeling challenges

The first challenge is specifying a suitable model and suitable prior
distributions:

- A suitable model should admit all the possibilities thought to be at all
  likely.
- A suitable prior should avoid giving zero or very small probabilities to
  possible events, but should also avoid spreading the probability over all
  possibilities.
- To avoid uninformative priors we may need to model **dependencies** between
  parameters, for example by introducing **latent variables** into the model and
  **hyperparameters** into the prior.

### Computational challenges

Computing the posterior distribution is the other big challenge. Several
approaches exist:

- **Analytical integration:** with **conjugate priors** the posterior can be
  computed analytically, but this only works for simple models.
- **Gaussian (Laplace) approximation:** approximate the posterior with a
  Gaussian; it works well when there is a lot of data compared to the model
  complexity.
- **Monte Carlo integration:** once we have samples from the posterior we can do
  many things; the common approach is **Markov Chain Monte Carlo** (MCMC),
  simulating a Markov chain that converges to the posterior.
- **Variational approximation:** a cleverer way of approximating the posterior;
  it is usually faster than MCMC but less general.

### Pros and cons of fixed basis functions

**Advantages:**

- Closed-form solution.
- Tractable Bayesian treatment.
- Arbitrary non-linearity with the proper basis functions.

**Limitations:**

- Basis functions are chosen independently from the training set.
- Curse of dimensionality.

## Reference

Notes based on the lecture slides by Marcello Restelli, _Machine Learning_,
Politecnico di Milano, March 5, 2022.
