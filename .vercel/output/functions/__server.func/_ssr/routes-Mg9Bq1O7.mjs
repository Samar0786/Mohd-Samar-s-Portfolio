import { i as __toESM } from "../_runtime.mjs";
import { i as require_react, r as require_jsx_runtime, t as useQuery } from "../_libs/react+tanstack__react-query.mjs";
import { E as isRedirect, g as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as TSS_SERVER_FUNCTION, i as createServerFn, o as getServerFnById } from "./server-CUAret0z.mjs";
import { a as Linkedin, c as Download, i as Mail, n as Moon, o as Github, r as MapPin, s as ExternalLink, t as Sun } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Mg9Bq1O7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useServerFn(serverFn) {
	const router = useRouter();
	return import_react.useCallback(async (...args) => {
		try {
			const res = await serverFn(...args);
			if (isRedirect(res)) throw res;
			return res;
		} catch (err) {
			if (isRedirect(err)) {
				err.options._fromLocation = router.stores.location.get();
				return router.navigate(router.resolveRedirect(err).options);
			}
			throw err;
		}
	}, [router, serverFn]);
}
var SECTIONS = [
	{
		id: "about",
		label: "about"
	},
	{
		id: "research",
		label: "research"
	},
	{
		id: "projects",
		label: "projects"
	},
	{
		id: "resume",
		label: "résumé"
	},
	{
		id: "github",
		label: "github"
	},
	{
		id: "skills",
		label: "skills"
	},
	{
		id: "contact",
		label: "contact"
	}
];
function ThemeToggle() {
	const [dark, setDark] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setDark(document.documentElement.classList.contains("dark"));
	}, []);
	const toggle = () => {
		const next = !dark;
		setDark(next);
		document.documentElement.classList.toggle("dark", next);
		try {
			localStorage.setItem("theme", next ? "dark" : "light");
		} catch {}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick: toggle,
		"aria-label": dark ? "Switch to light mode" : "Switch to dark mode",
		className: "rounded-md border border-border p-2 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary",
		children: dark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "size-4" })
	});
}
function Nav() {
	const [active, setActive] = (0, import_react.useState)("about");
	(0, import_react.useEffect)(() => {
		let frame = 0;
		const update = () => {
			frame = 0;
			const line = window.scrollY + window.innerHeight * .3;
			const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
			const last = SECTIONS[SECTIONS.length - 1];
			const first = SECTIONS[0];
			if (atBottom && last) {
				setActive(last.id);
				return;
			}
			let current = first ? first.id : "about";
			for (const { id } of SECTIONS) {
				const el = document.getElementById(id);
				if (el && el.getBoundingClientRect().top + window.scrollY <= line) current = id;
			}
			setActive(current);
		};
		const onScroll = () => {
			if (!frame) frame = requestAnimationFrame(update);
		};
		update();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);
		return () => {
			if (frame) cancelAnimationFrame(frame);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur md:hidden",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3 px-4 py-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#top",
					className: "font-display text-sm font-bold",
					children: "Mohd Samar"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "-mx-1 flex flex-1 gap-1 overflow-x-auto px-1",
					children: SECTIONS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `#${s.id}`,
						"aria-current": active === s.id ? "true" : void 0,
						className: `whitespace-nowrap rounded-md px-2 py-1 font-mono text-xs ${active === s.id ? "text-primary" : "text-muted-foreground"}`,
						children: s.label
					}, s.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {})
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: "fixed left-0 top-0 z-40 hidden h-screen w-56 flex-col justify-between border-r border-border bg-background px-6 py-10 md:flex",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#top",
				className: "font-display text-lg font-bold leading-tight",
				children: "Mohd Samar"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 font-mono text-xs text-muted-foreground",
				children: "full-stack / data eng"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "mt-10 flex flex-col gap-1",
				children: SECTIONS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: `#${s.id}`,
					"aria-current": active === s.id ? "true" : void 0,
					className: `rounded-md px-2 py-1.5 font-mono text-sm transition-colors ${active === s.id ? "bg-secondary text-primary" : "text-muted-foreground hover:text-foreground"}`,
					children: s.label
				}, s.id))
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {})]
	})] });
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var getGitHubActivity = createServerFn({ method: "GET" }).handler(createSsrRpc("c9c21e0a430f1d467922fad4d7bb47a08d8c11c468426a674588891b330c3fdc"));
function Eyebrow({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "font-mono text-xs tracking-wide",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-muted-foreground",
			children: "// "
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-primary",
			children
		})]
	});
}
function Section({ id, eyebrow, title, children }) {
	const ref = (0, import_react.useRef)(null);
	const [visible, setVisible] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver(([entry]) => {
			if (entry?.isIntersecting) {
				setVisible(true);
				io.disconnect();
			}
		}, { rootMargin: "-40px 0px" });
		io.observe(el);
		return () => io.disconnect();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id,
		ref,
		"data-visible": visible,
		className: "fade-up scroll-mt-24 border-t border-border py-16 md:py-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: eyebrow }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl font-bold tracking-tight md:text-3xl",
				children: title
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-8",
			children
		})]
	});
}
function Card({ children, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50 ${className}`,
		children
	});
}
function Chip({ children, tone = "muted" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `rounded-full border px-3 py-1 font-mono text-xs ${tone === "teal" ? "border-accent-2/40 text-accent-2" : "border-border text-muted-foreground"}`,
		children
	});
}
function relativeTime(iso) {
	const diff = Date.now() - new Date(iso).getTime();
	const mins = Math.round(diff / 6e4);
	if (mins < 60) return `${Math.max(mins, 1)} minute${mins === 1 ? "" : "s"} ago`;
	const hours = Math.round(mins / 60);
	if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
	const days = Math.round(hours / 24);
	if (days < 31) return `${days} day${days === 1 ? "" : "s"} ago`;
	const months = Math.round(days / 30.4);
	if (months < 12) return `${months} month${months === 1 ? "" : "s"} ago`;
	const years = Math.round(months / 12);
	return `${years} year${years === 1 ? "" : "s"} ago`;
}
function GitHubActivity() {
	const fetchActivity = useServerFn(getGitHubActivity);
	const { data, isPending } = useQuery({
		queryKey: ["github-activity"],
		queryFn: () => fetchActivity(),
		staleTime: 36e5
	});
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "font-mono text-sm text-muted-foreground",
		children: "Loading commit activity…"
	}) });
	if (!data?.ok || !data.lastCommitDate) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted-foreground",
		children: "Couldn't reach the GitHub API right now."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: "https://github.com/Samar0786",
		target: "_blank",
		rel: "noreferrer",
		className: "mt-3 inline-flex items-center gap-1.5 font-mono text-sm text-primary hover:underline",
		children: ["github.com/Samar0786 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-3.5" })]
	})] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-xs text-muted-foreground",
				children: "Last commit"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 font-display text-2xl font-bold text-foreground",
				children: relativeTime(data.lastCommitDate)
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-3",
					children: data.repos.map((repo) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-start gap-3 font-mono text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": true,
							className: "mt-2 size-2 shrink-0 rounded-full bg-success",
							style: { backgroundColor: "var(--color-success)" }
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: repo.url,
									target: "_blank",
									rel: "noreferrer",
									className: "font-medium text-foreground hover:text-primary hover:underline",
									children: repo.name
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-primary",
									children: repo.sha
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-muted-foreground",
									children: repo.message
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: relativeTime(repo.date)
								})
							]
						})]
					}, repo.name))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: "https://github.com/Samar0786",
				target: "_blank",
				rel: "noreferrer",
				className: "inline-flex items-center gap-1.5 font-mono text-sm text-primary hover:underline",
				children: ["github.com/Samar0786 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-3.5" })]
			})
		]
	});
}
var HERO_STACK = [
	"React.js",
	"Node.js",
	"Express.js",
	"MongoDB",
	"FastAPI",
	"Python"
];
var SKILL_GROUPS = [
	{
		label: "Languages",
		items: [
			"C",
			"C++",
			"Python",
			"JavaScript",
			"HTML",
			"CSS"
		]
	},
	{
		label: "Frameworks",
		items: [
			"React.js",
			"Node.js",
			"Express.js",
			"FastAPI"
		]
	},
	{
		label: "Databases",
		items: [
			"MongoDB",
			"MySQL",
			"PostgreSQL"
		]
	},
	{
		label: "Developer Tools",
		items: [
			"Git",
			"GitHub",
			"Postman",
			"VS Code",
			"Linux"
		]
	},
	{
		label: "Concepts",
		items: [
			"REST APIs",
			"JWT Authentication",
			"RBAC",
			"Microservices Architecture",
			"System Design Basics"
		]
	}
];
var PROJECTS = [{
	title: "Smart Hospital AI Platform",
	period: "2026",
	points: [
		"Built a full-stack healthcare platform using React.js, Node.js, Express.js, and MongoDB, with role-based dashboards for patients, doctors, and administrators.",
		"Designed secure REST APIs with JWT authentication and RBAC, covering appointment scheduling, medical report management, and duplicate-booking prevention.",
		"Integrated 3 FastAPI-based ML microservices for diabetes, heart disease, and liver disease prediction, communicating with the backend via REST.",
		"Tuned classification threshold and class weights to prioritize recall for clinical screening, outperforming three published diabetes-prediction models by 10%+ recall on the same dataset."
	],
	tags: [
		"React.js",
		"Node.js",
		"Express.js",
		"MongoDB",
		"FastAPI"
	],
	links: [{
		label: "backend repo",
		href: "https://github.com/Samar0786/Smart-Hospital-AI-Platform-backend"
	}]
}, {
	title: "SPMS@IIITP — Student Project Management System",
	period: "2025–2026",
	points: [
		"Co-built a full-stack system on React.js, Node.js, and MongoDB replacing IIIT Pune's manual Excel-based project tracking, now serving 1,500+ students and 500+ projects annually.",
		"Designed semester-specific workflows after requirement analysis with college administration, capturing distinct rules and dependencies across each stage of a student's project lifecycle.",
		"Built admin and faculty controls for project allocation, mentorship, and evaluation across the complete project lifecycle; mentored the incoming team through handover."
	],
	tags: [
		"React.js",
		"Node.js",
		"MongoDB"
	],
	links: [{
		label: "repo",
		href: "https://github.com/Student-Project-Management-System-IIITP/Student-Project-Management-System-IIITP"
	}]
}];
var RESUME_PATH = "/Mohd_Samar_Resume.pdf";
function Index() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "top",
			className: "mx-auto max-w-3xl px-5 pb-24 md:ml-56 md:mr-auto md:px-12 lg:mx-auto lg:ml-[calc(14rem+((100%-14rem-48rem)/2))]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "relative py-16 md:py-24",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": true,
						className: "pointer-events-none absolute -top-10 left-0 size-72 rounded-full opacity-25 blur-3xl",
						style: { background: "var(--color-primary)" }
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center gap-2 font-mono text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": true,
									className: "size-2 rounded-full",
									style: { backgroundColor: "var(--color-success)" }
								}), "available for full-stack & data engineering roles"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl",
								children: "Mohd Samar"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 font-display text-2xl font-semibold leading-snug md:text-3xl",
								children: "Building systems that hold up under real users."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground",
								children: "B.Tech Computer Science, IIIT Pune (2022–2026). Full-stack developer with experience building scalable web applications — React.js, Node.js, Express.js, FastAPI — and published HCI research on making those systems usable, not just functional."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6 flex flex-wrap gap-2",
								children: HERO_STACK.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, { children: t }, t))
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					id: "about",
					eyebrow: "about",
					title: "About",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-2 font-mono text-xs text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5" }), " Hinjewadi, Pune, Maharashtra"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 space-y-4 leading-relaxed text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "I'm a B.Tech Computer Science student at IIIT Pune (2022–2026, CGPA 7.86/10) and a full-stack developer experienced with React.js, Node.js, Express.js, MongoDB, MySQL, and PostgreSQL." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "I work across REST API design, JWT authentication, and RBAC, and I've integrated FastAPI-based ML services with frontend interfaces. Alongside project work I've solved 300+ problems across LeetCode, GeeksforGeeks, and CodeChef, and scored 97.43 percentile in JEE Mains 2022." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "I'm currently interviewing for full-stack, data engineering, and junior software engineering roles." })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					id: "research",
					eyebrow: "research",
					title: "Research",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-bold",
							children: "SPMS@IIITP Usability Evaluation"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: [
								"Published in the INTERACT 2025 proceedings (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Blending Experiences in Interaction Design" }),
								", LNCS Vol. 16478, Springer Cham, pp. 39–51); presented at the IFIP WG13.1 HCI Education Workshop, Belo Horizonte, Brazil (Sept 2025)."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 leading-relaxed text-muted-foreground",
							children: "Evaluated SPMS@IIITP with 24 participants across student, faculty, and administrative groups using the System Usability Scale (SUS), achieving an average score of 84.79/100. Demonstrated measurable improvements in transparency, automation, and collaboration in academic project management workflows."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "https://link.springer.com/chapter/10.1007/978-3-032-22934-2_4f",
							target: "_blank",
							rel: "noreferrer",
							className: "mt-5 inline-flex items-center gap-1.5 font-mono text-sm text-primary hover:underline",
							children: ["read the paper ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-3.5" })]
						})
					] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					id: "projects",
					eyebrow: "projects",
					title: "Projects",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-6",
						children: PROJECTS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-baseline justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-lg font-bold",
									children: p.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-xs text-muted-foreground",
									children: p.period
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-4 space-y-2.5",
								children: p.points.map((point) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex gap-3 text-sm leading-relaxed text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": true,
										className: "mt-2 size-1.5 shrink-0 rounded-full bg-accent-2"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: point })]
								}, point))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-5 flex flex-wrap gap-2",
								children: p.tags.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									tone: "teal",
									children: t
								}, t))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-5 flex flex-wrap gap-4",
								children: p.links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: l.href,
									target: "_blank",
									rel: "noreferrer",
									className: "inline-flex items-center gap-1.5 font-mono text-sm text-primary hover:underline",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, { className: "size-3.5" }),
										" ",
										l.label
									]
								}, l.href))
							})
						] }, p.title))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					id: "resume",
					eyebrow: "resume",
					title: "Résumé",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: RESUME_PATH,
						download: true,
						className: "inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), " Download PDF"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 overflow-hidden rounded-lg border border-border",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "hidden md:block w-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("object", {
								data: RESUME_PATH,
								type: "application/pdf",
								className: "h-[70vh] w-full",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "p-4 text-sm text-muted-foreground",
									children: [
										"PDF preview not available.",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: RESUME_PATH,
											target: "_blank",
											rel: "noreferrer",
											className: "text-primary underline",
											children: "Open PDF"
										})
									]
								})
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-center gap-4 p-8 md:hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-center text-sm text-muted-foreground",
								children: "PDF preview is not supported on mobile browsers."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: RESUME_PATH,
								target: "_blank",
								rel: "noreferrer",
								className: "inline-flex items-center gap-2 rounded-md border border-primary px-4 py-2 text-sm font-medium text-primary transition-opacity hover:opacity-80",
								children: "View Resume in Browser"
							})]
						})]
					})] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					id: "github",
					eyebrow: "github",
					title: "GitHub activity",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitHubActivity, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					id: "skills",
					eyebrow: "skills",
					title: "Skills",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6",
						children: [SKILL_GROUPS.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs text-muted-foreground",
							children: g.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 flex flex-wrap gap-2",
							children: g.items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, { children: i }, i))
						})] }, g.label)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-border pt-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-xs text-muted-foreground",
								children: "Certifications"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-muted-foreground",
								children: "The Complete Full-Stack Web Development Bootcamp (Udemy) — HTML, CSS, JavaScript, React.js, Node.js, Express.js, PostgreSQL, REST APIs, Authentication, Git, Web Deployment."
							})]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					id: "contact",
					eyebrow: "contact",
					title: "Contact",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "mailto:mohdsamarbinmehtab0786@gmail.com",
								className: "inline-flex items-center gap-2 font-mono text-sm text-primary hover:underline",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "size-4" }), " mohdsamarbinmehtab0786@gmail.com"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "https://github.com/Samar0786",
								target: "_blank",
								rel: "noreferrer",
								className: "inline-flex items-center gap-2 font-mono text-sm text-primary hover:underline",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, { className: "size-4" }), " github.com/Samar0786"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "https://www.linkedin.com/in/mohd-samar-996aa0262/",
								target: "_blank",
								rel: "noreferrer",
								className: "inline-flex items-center gap-2 font-mono text-sm text-primary hover:underline",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Linkedin, { className: "size-4" }), " linkedin.com/in/mohd-samar-996aa0262"]
							})
						]
					})
				})
			]
		})]
	});
}
//#endregion
export { Index as component };
