import HomeScene from "./HomeScene";
import AboutScene from "./AboutScene";
import ExperienceScene from "./ExperienceScene";
import ProjectsScene from "./ProjectsScene";
import ContactScene from "./ContactScene";
import NotFoundScene from "./NotFoundScene";

/* Route → 3D scene. Unknown routes get the 404 scene. */
const SCENES = {
  "/": HomeScene,
  "/about": AboutScene,
  "/experience": ExperienceScene,
  "/projects": ProjectsScene,
  "/contact": ContactScene,
};

export function sceneFor(path) {
  return SCENES[path] || NotFoundScene;
}
