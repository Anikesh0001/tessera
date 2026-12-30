// Starter projects for the LaTeX editor.
const R = String.raw;
export const TPL = [
  { name: 'Article', about: 'Sections, maths, a figure, a table and references', files: { 'main.tex': R`\documentclass[11pt,a4paper]{article}
\usepackage[T1]{fontenc}
\usepackage[margin=2.5cm]{geometry}
\usepackage{amsmath,amssymb,booktabs,tikz,microtype}
\usepackage[numbers]{natbib}
\usepackage[hidelinks]{hyperref}

\title{How far does a ball roll?}
\author{Your name}
\date{\today}

\begin{document}
\maketitle

\begin{abstract}
A short summary of what you did and what you found.
\end{abstract}

\section{Introduction}
Double-click a word in the PDF to jump to its line here.
Cite a book like this: \citet{knuth1984}.

\section{Method}
A ball that starts at speed $v_0$ and slows at a steady rate $a$ stops after
\begin{equation}\label{eq:distance}
  d = \int_0^{v_0/a} (v_0 - a t)\,dt = \frac{v_0^2}{2a}.
\end{equation}

\section{Results}
Table~\ref{tab:runs} compares Equation~\eqref{eq:distance} with three runs, and
Figure~\ref{fig:curve} shows the curve.

\begin{table}[ht]
  \centering
  \caption{Distance rolled in metres.}\label{tab:runs}
  \begin{tabular}{lrr}
    \toprule
    Start speed & Predicted & Measured \\
    \midrule
    1.0 m/s & 0.50 & 0.48 \\
    2.0 m/s & 2.00 & 1.93 \\
    3.0 m/s & 4.50 & 4.41 \\
    \bottomrule
  \end{tabular}
\end{table}

\begin{figure}[ht]
  \centering
  \begin{tikzpicture}[scale=1.1]
    \draw[->] (0,0) -- (4,0) node[right] {$v_0$};
    \draw[->] (0,0) -- (0,3) node[above] {$d$};
    \draw[very thick,teal] plot[domain=0:3.4,samples=40] (\x,{\x*\x/4.2});
  \end{tikzpicture}
  \caption{Distance grows with the square of the start speed.}\label{fig:curve}
\end{figure}

\bibliographystyle{plainnat}
\bibliography{references}
\end{document}
`, 'references.bib': R`@book{knuth1984,
  author    = {Donald E. Knuth},
  title     = {The {\TeX}book},
  publisher = {Addison-Wesley},
  year      = {1984}
}
` } },
  { name: 'CV', about: 'One page, clean headings', files: { 'main.tex': R`\documentclass[10.5pt,a4paper]{article}
\usepackage[T1]{fontenc}
\usepackage[margin=2cm]{geometry}
\usepackage{enumitem,titlesec,xcolor,tgheros}
\usepackage[hidelinks]{hyperref}
\renewcommand{\familydefault}{\sfdefault}
\definecolor{accent}{HTML}{0B5C62}
\pagestyle{empty}
\setlength{\parindent}{0pt}
\setlist[itemize]{leftmargin=1.2em,itemsep=1pt,topsep=3pt}
\titleformat{\section}{\large\bfseries\color{accent}}{}{0pt}{}[\vspace{-6pt}\rule{\linewidth}{0.6pt}]
\newcommand{\job}[4]{\textbf{#1}, #2\hfill #3\par{\small\color{gray}#4}\par}

\begin{document}
{\Huge\bfseries Asha Rao}\par\vspace{4pt}
Data analyst \quad \href{mailto:asha@example.com}{asha@example.com} \quad +00 00000 00000 \quad example.com

\section{Experience}
\job{Data analyst}{Northside Transport}{2023 to now}{City}
\begin{itemize}
  \item Built the weekly ridership report that replaced 14 spreadsheets.
  \item Cut the data refresh from 3 hours to 20 minutes.
\end{itemize}
\vspace{4pt}
\job{Junior analyst}{Harbour Foods}{2021 to 2023}{City}
\begin{itemize}
  \item Forecast demand for 60 products.
\end{itemize}

\section{Education}
\job{BSc Statistics}{State University}{2018 to 2021}{First class}

\section{Skills}
SQL, Python, R, Excel, dashboards, public speaking
\end{document}
` } },
  { name: 'Slides', about: 'A Beamer talk with steps and columns', files: { 'main.tex': R`\documentclass[aspectratio=169]{beamer}
\usetheme{Madrid}
\usecolortheme{seahorse}
\usepackage{tikz}

\title{A short talk}
\author{Your name}
\institute{Your organisation}
\date{\today}

\begin{document}
\frame{\titlepage}

\begin{frame}{What we will cover}
  \tableofcontents
\end{frame}

\section{The problem}
\begin{frame}{The problem}
  \begin{itemize}
    \item<1-> Points can appear one at a time
    \item<2-> \alert{This one} comes second
    \item<3-> And this one last
  \end{itemize}
\end{frame}

\section{The idea}
\begin{frame}{The idea}
  \begin{columns}
    \column{0.5\textwidth}
    \begin{block}{Claim}
      $1 + 2 + \dots + n = \frac{n(n+1)}{2}$
    \end{block}
    \column{0.45\textwidth}
    \begin{tikzpicture}[scale=0.5]
      \foreach \y in {1,...,5} \foreach \x in {1,...,\y} \fill[teal] (\x,-\y) circle (0.35);
    \end{tikzpicture}
  \end{columns}
\end{frame}
\end{document}
` } },
  { name: 'Homework', about: 'Numbered problems with proofs', files: { 'main.tex': R`\documentclass[11pt]{article}
\usepackage[T1]{fontenc}
\usepackage[margin=2.5cm]{geometry}
\usepackage{amsmath,amssymb,amsthm,enumitem,fancyhdr}
\pagestyle{fancy}\fancyhf{}
\lhead{Your name}\chead{Course 101}\rhead{Problem set 1}\cfoot{\thepage}
\newtheorem{problem}{Problem}
\newenvironment{solution}{\begin{proof}[Solution]}{\end{proof}}

\begin{document}
\begin{problem}
Show that the sum of two even integers is even.
\end{problem}
\begin{solution}
Let $a = 2m$ and $b = 2n$ with $m, n \in \mathbb{Z}$. Then $a + b = 2(m + n)$, which is even.
\end{solution}

\begin{problem}
Solve the system
\begin{align*}
  x + y &= 5 \\
  x - y &= 1
\end{align*}
\end{problem}
\begin{solution}
\begin{enumerate}[label=(\alph*)]
  \item Adding the equations gives $2x = 6$, so $x = 3$.
  \item Then $y = 5 - 3 = 2$.
\end{enumerate}
\end{solution}
\end{document}
` } },
  { name: 'Letter', about: 'Addresses, date and signature', files: { 'main.tex': R`\documentclass[11pt,a4paper]{letter}
\usepackage[T1]{fontenc}
\usepackage[margin=2.5cm]{geometry}
\signature{Your name}
\address{1 Your Street\\Your City}

\begin{document}
\begin{letter}{Recipient name\\Company\\Address}
\opening{Dear Recipient,}

Say why you are writing in the first sentence.

Then give the details the reader needs to act.

\closing{Yours sincerely,}
\end{letter}
\end{document}
` } },
  { name: 'Thesis', about: 'Chapters in separate files, contents and index', files: { 'main.tex': R`\documentclass[11pt,a4paper,oneside]{book}
\usepackage[T1]{fontenc}
\usepackage[margin=2.8cm]{geometry}
\usepackage{amsmath,amsthm,makeidx,setspace}
\usepackage[numbers]{natbib}
\usepackage[hidelinks]{hyperref}
\newtheorem{theorem}{Theorem}[chapter]
\makeindex
\onehalfspacing

\title{Title of the thesis}
\author{Your name}
\date{\today}

\begin{document}
\frontmatter
\maketitle
\tableofcontents
\mainmatter
\include{chapters/introduction}
\include{chapters/results}
\backmatter
\bibliographystyle{plainnat}
\bibliography{references}
\printindex
\end{document}
`, 'chapters/introduction.tex': R`\chapter{Introduction}
Each chapter\index{chapter} is its own file. Earlier work is described by \citet{euler1748}.
`, 'chapters/results.tex': R`\chapter{Results}\label{ch:results}
\begin{theorem}
There is no largest prime\index{prime}.
\end{theorem}
\begin{proof}
Multiply all the primes you have and add one.
\end{proof}
`, 'references.bib': R`@book{euler1748,
  author = {Leonhard Euler}, title = {Introductio in analysin infinitorum}, year = {1748}, publisher = {Bousquet}
}
` } },
  { name: 'Any language', about: 'XeLaTeX with Unicode text and named fonts', eng: 'xe', files: { 'main.tex': R`\documentclass[12pt,a4paper]{article}
\usepackage[margin=2.5cm]{geometry}
\usepackage{fontspec}
% Fonts you can name here: Noto Serif, Noto Sans, Noto Sans Mono,
% TeX Gyre Termes, TeX Gyre Pagella, TeX Gyre Heros, TeX Gyre Cursor.
% For any other font, upload its .ttf or .otf file and use its file name.
\setmainfont{Noto Serif}
\setsansfont{Noto Sans}

\begin{document}
\section*{Unicode text}
Žluťoučký kůň. Привет, мир. Καλημέρα κόσμε. Xin chào. ₹ 1,250 and € 14.
\end{document}
` } },
  { name: 'Empty', about: 'Just the basics', files: { 'main.tex': R`\documentclass{article}
\begin{document}

\end{document}
` } },
];
