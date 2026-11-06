export default function Home() {
  return (
    <main className="pagina">
      <h1 className="titulo">Nossa Família</h1>

      <div className="arvore">
        <ul>
          <li>
            {/* Pais */}
            <div className="casal">
              <div className="membro membro--pai">
                <span className="icone icone--adulto" aria-hidden="true">
                  {/* Kelvin em pé, com bigode ruivo */}
                  <svg viewBox="0 0 32 64">
                    <rect x="11" y="38" width="4.5" height="26" rx="2" fill="#3b4a6b"/>
                    <rect x="16.5" y="38" width="4.5" height="26" rx="2" fill="#3b4a6b"/>
                    <rect x="5.5" y="20" width="4" height="19" rx="2" fill="#3b82c4"/>
                    <rect x="22.5" y="20" width="4" height="19" rx="2" fill="#3b82c4"/>
                    <circle cx="7.5" cy="39.5" r="2.2" fill="#f5d0b5"/>
                    <circle cx="24.5" cy="39.5" r="2.2" fill="#f5d0b5"/>
                    <rect x="9" y="18" width="14" height="22" rx="4" fill="#3b82c4"/>
                    <rect x="14" y="14" width="4" height="5" fill="#f5d0b5"/>
                    <circle cx="16" cy="9" r="7.5" fill="#f5d0b5"/>
                    <path d="M8.5 8 Q8.5 1 16 1 Q23.5 1 23.5 8 Q20 4.5 16 5 Q12 4.5 8.5 8Z" fill="#6b3e26"/>
                    <circle cx="13.3" cy="8.6" r="0.9" fill="#2b2a33"/>
                    <circle cx="18.7" cy="8.6" r="0.9" fill="#2b2a33"/>
                    <path d="M11.2 12.7 Q13.8 10.3 16 11.8 Q18.2 10.3 20.8 12.7 Q18.2 14.1 16 12.9 Q13.8 14.1 11.2 12.7Z" fill="#d2601a"/>
                  </svg>
                </span>
                <strong className="nome">KELVIN</strong>
                <span className="papel">Pai</span>
              </div>

              <span className="uniao" aria-label="e">❤</span>

              <div className="membro membro--mae">
                <span className="icone icone--adulto" aria-hidden="true">🧍🏻‍♀️</span>
                <strong className="nome">GIULLIA</strong>
                <span className="papel">Mãe</span>
              </div>
            </div>

            <ul>
              {/* Filhos */}
              <li>
                <div className="membro membro--filha">
                  <span className="icone icone--crianca" aria-hidden="true">
                    {/* Ayumi: cabelo preto liso com franja, olhos amendoados */}
                    <svg viewBox="0 0 64 64">
                      <path d="M10 30 Q10 6 32 6 Q54 6 54 30 L54 52 Q48 56 44 50 L44 34 L20 34 L20 50 Q16 56 10 52Z" fill="#1f1b1d"/>
                      <path d="M14 64 Q16 50 32 50 Q48 50 50 64Z" fill="#b35fd1"/>
                      <ellipse cx="32" cy="32" rx="15" ry="16" fill="#f7dcc5"/>
                      <path d="M16.5 29 C16 13 24 10 32 10 C40 10 48 13 47.5 29 L47.5 24 L16.5 24Z" fill="#1f1b1d"/>
                      <circle cx="45" cy="18" r="2.6" fill="#f07ab0"/>
                      <ellipse cx="26" cy="33" rx="2.8" ry="1.2" fill="#2b2a33" transform="rotate(8 26 33)"/>
                      <ellipse cx="38" cy="33" rx="2.8" ry="1.2" fill="#2b2a33" transform="rotate(-8 38 33)"/>
                      <circle cx="22.5" cy="38.5" r="2.4" fill="#f4a3a3" opacity="0.55"/>
                      <circle cx="41.5" cy="38.5" r="2.4" fill="#f4a3a3" opacity="0.55"/>
                      <path d="M28.5 42 q3.5 2.6 7 0" stroke="#b5615a" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
                    </svg>
                  </span>
                  <strong className="nome">AYUMI</strong>
                  <span className="papel">Filha</span>
                </div>
              </li>
              <li>
                <div className="membro membro--filho">
                  <span className="icone icone--crianca" aria-hidden="true">
                    {/* Anthony: cabelo preto liso com franja curta, olhos amendoados */}
                    <svg viewBox="0 0 64 64">
                      <path d="M15 32 Q14 8 32 8 Q50 8 49 32Z" fill="#1f1b1d"/>
                      <path d="M14 64 Q16 50 32 50 Q48 50 50 64Z" fill="#2f9e74"/>
                      <circle cx="17" cy="34" r="3" fill="#f7dcc5"/>
                      <circle cx="47" cy="34" r="3" fill="#f7dcc5"/>
                      <ellipse cx="32" cy="32" rx="15" ry="16" fill="#f7dcc5"/>
                      <path d="M16 28 C16 12 24 9 32 9 C40 9 48 12 48 28 L44 23 L40 26 L36 22 L32 26 L28 22 L24 26 L20 23Z" fill="#1f1b1d"/>
                      <ellipse cx="26" cy="33" rx="2.8" ry="1.2" fill="#2b2a33" transform="rotate(8 26 33)"/>
                      <ellipse cx="38" cy="33" rx="2.8" ry="1.2" fill="#2b2a33" transform="rotate(-8 38 33)"/>
                      <path d="M28.5 42 q3.5 2.6 7 0" stroke="#b5615a" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
                    </svg>
                  </span>
                  <strong className="nome">ANTHONY</strong>
                  <span className="papel">Filho</span>
                </div>
              </li>

              {/* Pets */}
              <li>
                <div className="grupo">
                  <span aria-hidden="true">🐾</span> Pets
                </div>
                <ul>
                  <li>
                    <div className="membro membro--pet">
                      <span className="icone" aria-hidden="true">
                        {/* Husky siberiano ruivo */}
                        <svg viewBox="0 0 64 64">
                          <polygon points="9,30 13,3 30,19" fill="#c8692b"/>
                          <polygon points="55,30 51,3 34,19" fill="#c8692b"/>
                          <polygon points="15,22 16,11 24,19" fill="#f6e3d4"/>
                          <polygon points="49,22 48,11 40,19" fill="#f6e3d4"/>
                          <ellipse cx="32" cy="37" rx="23" ry="21" fill="#c8692b"/>
                          <polygon points="29,16 35,16 38,36 26,36" fill="#ffffff"/>
                          <ellipse cx="32" cy="47" rx="15" ry="11" fill="#ffffff"/>
                          <ellipse cx="23" cy="28.5" rx="3.5" ry="2" fill="#ffffff"/>
                          <ellipse cx="41" cy="28.5" rx="3.5" ry="2" fill="#ffffff"/>
                          <circle cx="23" cy="34" r="3.2" fill="#5bb6e8"/>
                          <circle cx="41" cy="34" r="3.2" fill="#5bb6e8"/>
                          <circle cx="23" cy="34" r="1.4" fill="#1f1f24"/>
                          <circle cx="41" cy="34" r="1.4" fill="#1f1f24"/>
                          <ellipse cx="32" cy="43" rx="3.8" ry="2.6" fill="#1f1f24"/>
                          <path d="M32 45.5 v3 M27.5 48 q4.5 3.2 9 0" stroke="#1f1f24" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
                        </svg>
                      </span>
                      <strong className="nome">SHANG</strong>
                      <span className="papel">Cachorro</span>
                    </div>
                  </li>
                  <li>
                    <div className="membro membro--pet">
                      <span className="icone icone--gata" aria-hidden="true">🐈</span>
                      <strong className="nome">LUNNA</strong>
                      <span className="papel">Gata</span>
                    </div>
                  </li>
                  <li>
                    <div className="membro membro--pet">
                      <span className="icone" aria-hidden="true">
                        {/* Mel: pinscher cor de mel com rabo pitoco */}
                        <svg viewBox="0 0 64 64">
                          <rect x="50" y="20" width="4.5" height="8" rx="2.2" fill="#b9772a" transform="rotate(25 52 28)"/>
                          <rect x="43" y="36" width="3.5" height="21" rx="1.6" fill="#b9772a"/>
                          <rect x="27" y="36" width="3.5" height="21" rx="1.6" fill="#b9772a"/>
                          <rect x="48" y="36" width="3.5" height="21" rx="1.6" fill="#d99a3e"/>
                          <rect x="23" y="36" width="3.5" height="21" rx="1.6" fill="#d99a3e"/>
                          <ellipse cx="38" cy="33" rx="15" ry="8" fill="#d99a3e"/>
                          <polygon points="21,31 28,22 33,28 27,38" fill="#d99a3e"/>
                          <polygon points="16,18 14,3 22,15" fill="#b9772a"/>
                          <polygon points="21,16 24,3 27,17" fill="#d99a3e"/>
                          <ellipse cx="20" cy="22" rx="8" ry="6.5" fill="#d99a3e"/>
                          <ellipse cx="10" cy="24.5" rx="7" ry="3.2" fill="#d99a3e"/>
                          <circle cx="17" cy="20.5" r="1.4" fill="#1f1f24"/>
                          <circle cx="4" cy="23.8" r="1.7" fill="#1f1f24"/>
                          <path d="M25 27 L30 33" stroke="#d6453c" strokeWidth="2.4" strokeLinecap="round"/>
                        </svg>
                      </span>
                      <strong className="nome">MEL</strong>
                      <span className="papel">Cachorra</span>
                    </div>
                  </li>
                </ul>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </main>
  );
}
