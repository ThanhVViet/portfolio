import styles from './SkillsStyles.module.css';
import checkMarkIconDark from '../../assets/checkmark-dark.svg';
import checkMarkIconLight from '../../assets/checkmark-light.svg';
import SkillList from '../../common/SkillList';
import { useTheme } from '../../common/ThemeContext';

function Skills() {
  const { theme } = useTheme();
  const checkMarkIcon =
    theme === 'light' ? checkMarkIconLight : checkMarkIconDark;

  return (
    <section id="skills" className={styles.container}>
      <h1 className="sectionTitle">Skills</h1>

      <div className={styles.skillList}>
        <SkillList src={checkMarkIcon} skill="Java" />
        <SkillList src={checkMarkIcon} skill="JavaScript" />
        <SkillList src={checkMarkIcon} skill="TypeScript" />
        {/*<SkillList src={checkMarkIcon} skill="Python" />*/}
        <SkillList src={checkMarkIcon} skill="HTML / CSS" />
      </div>

      <hr />

      <div className={styles.skillList}>
        <SkillList src={checkMarkIcon} skill="React JS" />
        <SkillList src={checkMarkIcon} skill="Thymeleaf" />
        <SkillList src={checkMarkIcon} skill="Java Core" />
        <SkillList src={checkMarkIcon} skill="Spring Boot" />
        <SkillList src={checkMarkIcon} skill="Spring Data JPA" />
        <SkillList src={checkMarkIcon} skill="Spring Security" />
        <SkillList src={checkMarkIcon} skill="Hibernate" />
      </div>

      <hr />

      <div className={styles.skillList}>
        <SkillList src={checkMarkIcon} skill="OAuth2 / JWT / RESTful APIs" />
        <SkillList src={checkMarkIcon} skill="MySQL" />
        {/*<SkillList src={checkMarkIcon} skill="Mongodb" />*/}
        {/*<SkillList src={checkMarkIcon} skill="ChromaDB" />*/}
        <SkillList src={checkMarkIcon} skill="Docker" />
        <SkillList src={checkMarkIcon} skill="Kubernetes (Minikube)" />
        <SkillList src={checkMarkIcon} skill="Git" />
        <SkillList src={checkMarkIcon} skill="Postman" />
        <SkillList
          src={checkMarkIcon}
          skill="Microservices Architecture (basic)"
        />
        <SkillList src={checkMarkIcon} skill="Spring Cloud Gateway" />
        <SkillList src={checkMarkIcon} skill="Eureka Server" />
        {/*<SkillList src={checkMarkIcon} skill="Config Server" />*/}
        <SkillList
          src={checkMarkIcon}
          skill="Inter-service Communication (REST)"
        />
        <SkillList src={checkMarkIcon} skill="Message Broker (Kafka)" />
      </div>
    </section>
  );
}

export default Skills;
