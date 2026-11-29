---
layout: page
title: Test
permalink: /test/
nav: false
---

_Temporary scratch page — safe to delete._

# Substituting eigenvalues back to get eigenvectors

Take the matrix

$$
A = \begin{pmatrix} 1 & 2 \\ 1 & 0 \end{pmatrix}.
$$

From $\det(A - \lambda I_2) = 0$ we found the eigenvalues $\lambda = 2$ and
$\lambda = -1$. Substituting each one back into $(A - \lambda I_2)v = 0$ gives
the corresponding eigenvector.

## For $\lambda = 2$

$$
(A - 2I_2)v
= \begin{pmatrix} 1 - 2 & 2 \\ 1 & 0 - 2 \end{pmatrix}
  \begin{pmatrix} v_1 \\ v_2 \end{pmatrix}
= \begin{pmatrix} -1 & 2 \\ 1 & -2 \end{pmatrix}
  \begin{pmatrix} v_1 \\ v_2 \end{pmatrix}
= 0 .
$$

This gives two equations:

$$
-v_1 + 2v_2 = 0, \qquad v_1 - 2v_2 = 0 .
$$

They are the **same** equation, so there is one free variable. Choosing
$v_2 = 1$ gives $v_1 = 2$, hence

$$
v = \begin{pmatrix} 2 \\ 1 \end{pmatrix}.
$$

Any non-zero multiple (e.g. $(4,2)$ or $(-2,-1)$) is also an eigenvector: only
the direction matters.

## For $\lambda = -1$

$$
(A + I_2)v
= \begin{pmatrix} 2 & 2 \\ 1 & 1 \end{pmatrix}
  \begin{pmatrix} v_1 \\ v_2 \end{pmatrix}
= 0 .
$$

This gives $v_1 + v_2 = 0$, i.e. $v_1 = -v_2$. Choosing $v_2 = -1$ gives

$$
v = \begin{pmatrix} 1 \\ -1 \end{pmatrix}.
$$

Choosing $v_2 = 1$ would give $(-1,1)$ — the same line, opposite sign.

## Key idea

$\det(A - \lambda I) = 0$ makes the rows of $A - \lambda I$ dependent, so the
system has a free variable and infinitely many solutions along a line. Any
non-zero point on that line is an eigenvector for that $\lambda$.
