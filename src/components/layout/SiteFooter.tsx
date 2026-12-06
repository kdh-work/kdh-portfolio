import { profile } from "@/content/profile";
import styles from "./SiteFooter.module.css";

/** 공개 페이지에는 연락처(이메일, 전화번호, 거주지)와 학교를 두지 않는다. 파일로 제출하는 이력서에만 적는다. */
export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <p className={styles.updated}>
          {profile.name} · 최종 갱신 {profile.updatedAt}
        </p>
      </div>
    </footer>
  );
}
