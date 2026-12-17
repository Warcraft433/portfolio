<h1 align="center">Adarsh A · Developer Portfolio</h1>

<p align="center">
  Java backend developer in Bengaluru, India<br>
  Spring Boot · SQL · REST APIs · Computer vision
</p>

<p align="center">
  <strong><a href="https://adarsh-dev-io.vercel.app/">View the live portfolio ↗</a></strong>
  &nbsp; · &nbsp;
  <a href="src/assets/Adarsh_A-Resume.pdf">Résumé (PDF)</a>
  &nbsp; · &nbsp;
  <a href="https://www.linkedin.com/in/adarsh-ece">LinkedIn</a>
</p>

[![Desktop preview of Adarsh’s portfolio with an orange eclipse over a mountain lookout](docs/portfolio-desktop.jpg)](https://adarsh-dev-io.vercel.app/)

<details>
<summary>See the mobile layout</summary>

<p align="center">
  <a href="https://adarsh-dev-io.vercel.app/">
    <img src="docs/portfolio-mobile.jpg" alt="Mobile portfolio with an eclipse, project and résumé buttons" width="320">
  </a>
</p>
</details>

## Projects

My electronics background led me to build tools that connect hardware and software. Today I work on Java backends, database design and computer vision.

| Project | Engineering focus |
| --- | --- |
| [WorkSphere](https://github.com/Warcraft433/WorkSphere) | Managing employee records and role-based access with Java, Spring Boot and PostgreSQL. |
| [PrintGuard AI](https://github.com/Warcraft433/AI_3D_Printer) | Detecting print defects with YOLOv8 and OpenCV, with wireless printer control through OctoPrint. |
| [JobFit Resume](https://github.com/Warcraft433/JobFit-Resume) | Comparing a résumé with a job description to identify relevant experience. |
| Infrared 3D scanner | Turning distance readings into a 3D point cloud. |

## Inside the site

I built the portfolio with **React, TypeScript and Vite**. Tailwind CSS handles responsive layouts and light and dark themes. Framer Motion animates the interface.

- The [architecture diagram](src/components/ArchitectureViz.tsx) shows how a React client, a Spring Boot API and a database fit together.
- The [projects section](src/sections/Projects.tsx) pairs project case studies with recent public repositories fetched from GitHub.
- The [résumé viewer](src/components/ResumeModal.tsx) lets visitors read or download the PDF without leaving the portfolio.

## Run locally

With Node.js 22.12+ and npm installed, run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To check the production build, run `npm run build` followed by `npm run preview`.

Vercel deploys the `main` branch of this repository to [adarsh-dev-io.vercel.app](https://adarsh-dev-io.vercel.app/).
