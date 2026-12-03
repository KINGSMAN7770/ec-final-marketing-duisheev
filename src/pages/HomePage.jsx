import { Link } from 'react-router-dom';

import PhotoSlot from '../components/PhotoSlot';
import SectionTitle from '../components/SectionTitle';
import AnimatedCounter from '../components/AnimatedCounter';
import CaseCard from '../components/CaseCard';

import { hero, facts, approach, advantages, tools, careers } from '../data/program';
import { curriculum } from '../data/curriculum';
import { stats } from '../data/stats';
import { cases } from '../data/cases';

import styles from './HomePage.module.css';

// Главная страница = страница направления «Маркетинг».
// Вся разметка здесь, все тексты — в src/data/.
function HomePage() {
  return (
    <>
      {/* ===== 1. Hero ===== */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroContent}>
            <p className={styles.heroEyebrow}>{hero.eyebrow}</p>
            <h1 className={styles.heroTitle}>
              {hero.titleLine1}
              <span className={styles.heroTitleAccent}>{hero.titleLine2}</span>
            </h1>
            <p className={styles.heroText}>{hero.description}</p>

            <div className={styles.heroActions}>
              <Link to="/contacts" className="btn">
                Поступить
              </Link>
              <Link to="/curriculum" className="btn btn-outline">
                Учебный план
              </Link>
            </div>

            <ul className={styles.tags}>
              {hero.tags.map((tag) => (
                <li key={tag} className={styles.tag}>
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <PhotoSlot
            src={hero.photo}
            alt="Студенты направления «Маркетинг» на занятии"
            ratio="portrait"
            label="Фото студентов"
            className={styles.heroPhoto}
          />
        </div>
      </section>

      {/* ===== 2. Факты ===== */}
      <section className={styles.factsSection} aria-label="Коротко о программе">
        <div className="container">
          <ul className={styles.facts}>
            {facts.map((fact) => (
              <li key={fact.id} className={styles.fact}>
                <span className={styles.factLabel}>{fact.label}</span>
                <span className={styles.factValue}>{fact.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== 3. От контента до аналитики ===== */}
      <section className="section">
        <div className={`container ${styles.approachGrid}`}>
          <PhotoSlot
            src={approach.photo}
            alt="Занятие по маркетингу"
            ratio="square"
            label="Фото с занятия"
          />

          <div>
            <SectionTitle
              eyebrow={approach.eyebrow}
              title={approach.titleLine1}
              accent={approach.titleLine2}
              description={approach.description}
            />
            <ul className={styles.bullets}>
              {approach.bullets.map((bullet) => (
                <li key={bullet.id} className={styles.bullet}>
                  <h3 className={styles.bulletTitle}>{bullet.title}</h3>
                  <p>{bullet.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===== 4. Почему здесь + инструменты ===== */}
      <section className="section section-surface">
        <div className="container">
          <SectionTitle
            eyebrow="Почему стоит учиться здесь"
            title="Учёба, которая сразу"
            accent="становится опытом"
          />

          <ul className={styles.advantages}>
            {advantages.map((item) => (
              <li key={item.id} className={styles.advantage}>
                <span className={styles.advantageNumber}>{item.number}</span>
                <h3 className={styles.advantageTitle}>{item.title}</h3>
                <p className={styles.advantageText}>{item.text}</p>
              </li>
            ))}
          </ul>

          <div className={styles.tools}>
            <h3 className={styles.toolsTitle}>Инструменты, которые осваивают студенты</h3>
            <ul className={styles.toolsList}>
              {tools.map((tool) => (
                <li key={tool.id} className={styles.tool}>
                  {tool.name}
                  <span className={styles.toolGroup}>{tool.group}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===== 5. Счётчики ===== */}
      <section className="section section-dark">
        <div className="container">
          <SectionTitle
            eyebrow="В цифрах"
            title="Программа, построенная"
            accent="вокруг практики"
            inverse
          />
          <div className={styles.stats}>
            {stats.map((stat) => (
              <AnimatedCounter
                key={stat.id}
                end={stat.end}
                suffix={stat.suffix}
                label={stat.label}
                variant="dark"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ===== 6. Учебный план (кратко) ===== */}
      <section className="section">
        <div className="container">
          <div className={styles.sectionHead}>
            <SectionTitle eyebrow="Учебный план" title="4 семестра —" accent="от основ до индустрии" />
            <Link to="/curriculum" className={styles.moreLink}>
              Подробнее о плане →
            </Link>
          </div>

          <ol className={styles.semesters}>
            {curriculum.map((semester) => (
              <li key={semester.id} className={styles.semester}>
                <span className={styles.semesterLabel}>{semester.label}</span>
                <h3 className={styles.semesterTitle}>{semester.title}</h3>
                <ul className={styles.semesterTopics}>
                  {semester.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== 7. Превью кейсов ===== */}
      <section className="section section-surface">
        <div className="container">
          <div className={styles.sectionHead}>
            <SectionTitle
              eyebrow="Кейсы студентов"
              title="Задача → решение →"
              accent="результат в цифрах"
            />
            <Link to="/cases" className={styles.moreLink}>
              Все кейсы →
            </Link>
          </div>

          <div className={styles.cases}>
            {cases.map((item) => (
              <CaseCard key={item.id} item={item} compact />
            ))}
          </div>
        </div>
      </section>

      {/* ===== 8. Карьера ===== */}
      <section className="section">
        <div className="container">
          <div className={styles.sectionHead}>
            <SectionTitle eyebrow="Карьера" title="Кем ты станешь" accent="после выпуска" />
            <Link to="/career" className={styles.moreLink}>
              Подробнее о карьере →
            </Link>
          </div>

          <ul className={styles.careers}>
            {careers.map((career) => (
              <li key={career.id} className={styles.career}>
                <h3 className={styles.careerTitle}>{career.title}</h3>
                <p className={styles.careerText}>{career.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== 9. CTA ===== */}
      <section className={styles.cta}>
        <div className={`container ${styles.ctaInner}`}>
          <div>
            <h2 className={styles.ctaTitle}>Начни карьеру в маркетинге уже сейчас</h2>
            <p className={styles.ctaText}>
              Поступление после 9 или 11 класса. Ответим на вопросы и поможем с документами.
            </p>
          </div>
          <Link to="/contacts" className={`btn ${styles.ctaButton}`}>
            Поступить
          </Link>
        </div>
      </section>
    </>
  );
}

export default HomePage;
