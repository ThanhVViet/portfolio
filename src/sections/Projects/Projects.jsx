import styles from './ProjectsStyles.module.css';
import viberr from '../../assets/1.avif';
import freshBurger from '../../assets/2.png';
import hipsster from '../../assets/3.jpg';
// import fitLift from '../../assets/fitlift.png';
import ProjectCard from '../../common/ProjectCard';

function Projects() {
  return (
    <section id="projects" className={styles.container}>
      <h1 className="sectionTitle">Projects</h1>
      <div className={styles.projectsContainer}>
        <ProjectCard
          src={viberr}
          link="https://github.com/orgs/PBL7-tv/repositories"
          h3="VGear"
          p="E-Commerce Website"
        />
        <ProjectCard
          src={freshBurger}
          link="h https://github.com/orgs/PBL6-Medibooker/repositories"
          h3="MediBooker"
          p="Booking Website"
        />
        <ProjectCard
          src={hipsster}
          link=" https://github.com/A0223I1-Org/A0223I1-Repo-BE"
          h3="Phamacy Store"
          p="Management Website"
        />
        {/*<ProjectCard*/}
        {/*  src={fitLift}*/}
        {/*  link="https://github.com/Ade-mir/company-landing-page-2"*/}
        {/*  h3="FitLift"*/}
        {/*  p="Fitness App"*/}
        {/*/>*/}
      </div>
    </section>
  );
}

export default Projects;
