<div align="center">

# FORET 포트폴리오

학력, 자격증, 논문·특허, 대외활동, 프로젝트를 정리한 포트폴리오입니다.

<img src=".github/readme/home.webp" width="820" alt="포트폴리오 첫 화면">

</div>

## 학력

- **덕성여자대학교(서울) 사이버보안전공 학사** 졸업, 2021.03 ~ 2026.08

## 자격증

- **SQLD** 2026.06
- **정보처리기사** 2025.12
- **AWS Cloud Practitioner** 2025.07
- **리눅스마스터 2급** 2025.03

## 논문·특허

- **Tracing What AI Agents Did: Provenance Graphs from Disk Artifacts**<br>논문, ICAIIC 2027 채택, 공동 제1저자
- **[STT 공격에 강인한 한국어 난독화 음성 CAPTCHA 설계 및 구현](https://doi.org/10.33778/kcsa.2026.26.1.063)**<br>논문, 융합보안논문지 Vol.26 No.1, 제1저자
- **[비동기 입출력 및 머신러닝 모델 기반 보안 위협 감지 시스템 및 방법](https://patents.google.com/patent/KR102996906B1/ko)**<br>특허, 제10-2996906호

## 대외활동

- **BoB** 한국인터넷진흥원, 2026
- **화이트햇스쿨** 한국정보기술연구원, 2025
- **K-Shield Jr 침해사고 분석 및 대응 과정** 한국인터넷진흥원, 2024
- **S-개발자** 한국정보보호산업협회, 2023

## 기술 스택

- **언어** Python, Lua, SQL
- **클라우드** AWS WAF, CloudTrail, EventBridge, Config, IAM, Lambda, Step Functions, API Gateway, SNS, S3, EC2, SageMaker, Terraform
- **보안 관제** SIEM(Sumo Logic)
- **포렌식·분석** Wireshark, TSK, FTK Imager
- **데이터베이스** Neo4j, MySQL
- **AI·음성** LLM, MCP, Google STT, Google TTS, Whisper
- **서버·실습 환경** Linux, Docker, Nginx(OpenResty), Flask, VMware, ICSim
- **문서화** GitHub, GitBook

## 프로젝트

<table>
  <tr>
    <td width="34%" valign="top"><img src=".github/readme/ai-agent.webp" width="260" alt="AI 에이전트 행위 재구성"></td>
    <td valign="top">
      <b>AI 에이전트 아티팩트 분석을 통한 행위 재구성 및 프로비넌스 그래프 구축</b><br>
      <sub>2026.09 ~ 2026.12</sub><br><br>
      AI 에이전트 4종이 PC에 남긴 아티팩트를 통합 분석해, 사용자 요청부터 명령 실행, 파일 수정까지의 행위를 그래프와 보고서로 재구성하는 도구를 개발했습니다.<br><br>
      <b>결과</b> ICAIIC 2027 논문 채택(공동 제1저자)<br>
      <b>기술</b> Python, Neo4j, LLM, MCP, TSK, Docker, AWS EC2, Terraform<br><br>
      <a href="https://youtu.be/E_qf0j8aVvI">시연 영상</a>
    </td>
  </tr>
  <tr>
    <td width="34%" valign="top"><img src=".github/readme/aws-incident.webp" width="260" alt="AWS 침해사고 탐지·대응"></td>
    <td valign="top">
      <b>클라우드 환경의 침해사고 탐지 및 대응 환경 구축</b><br>
      <sub>2025.05 ~ 2025.08</sub><br><br>
      AWS에서 일어날 수 있는 침해사고 시나리오마다 탐지와 알림을 구현하고, 반복되는 공격은 IP 차단까지 자동화했습니다.<br><br>
      <b>결과</b> 탐지·대응 시나리오 6개 구현<br>
      <b>기술</b> AWS WAF, CloudTrail, EventBridge, Config, SIEM(Sumo Logic), Python, Terraform<br><br>
      <a href="https://dont-do-that-aws.gitbook.io/introduction">GitBook 워크북</a>
    </td>
  </tr>
  <tr>
    <td width="34%" valign="top"><img src=".github/readme/stt-captcha.webp" width="260" alt="난독화 음성 CAPTCHA"></td>
    <td valign="top">
      <b>STT 공격에 강인한 한국어 난독화 음성 CAPTCHA 설계 및 구현</b><br>
      <sub>2025.03 ~ 2025.12</sub><br><br>
      음성 CAPTCHA가 AI 음성 인식(STT)으로 쉽게 우회되는 것을 확인하고, 한국어 발음 규칙으로 AI가 인식하기 어려운 음성 CAPTCHA를 만들었습니다.<br><br>
      <b>결과</b> 융합보안논문지 논문 게재(제1저자)<br>
      <b>기술</b> Python, Google TTS, Google STT, Whisper<br><br>
      <a href="https://doi.org/10.33778/kcsa.2026.26.1.063">논문 원문</a>
    </td>
  </tr>
  <tr>
    <td width="34%" valign="top"><img src=".github/readme/ml-waf.webp" width="260" alt="머신러닝 웹 방화벽"></td>
    <td valign="top">
      <b>오픈소스 웹 방화벽 기반 머신러닝 모델 개발</b><br>
      <sub>2023.07 ~ 2023.12</sub><br><br>
      웹 서버로 들어오는 요청을 Nginx가 먼저 받아 머신러닝 모델로 검사하고, 공격이면 로그를 남긴 뒤 서버에 도달하기 전에 차단하는 웹 방화벽을 개발했습니다.<br><br>
      <b>결과</b> 특허 등록(제10-2996906호)<br>
      <b>기술</b> Python, AWS SageMaker, MySQL, OpenResty(Nginx, Lua), Flask, Docker<br><br>
      <a href="https://github.com/FORET02/mlwaf">GitHub</a> · <a href="https://patents.google.com/patent/KR102996906B1/ko">특허 정보</a>
    </td>
  </tr>
  <tr>
    <td width="34%" valign="top"><img src=".github/readme/car-ctf.webp" width="260" alt="포렌식·차량 CTF"></td>
    <td valign="top">
      <b>포렌식 및 차량 CTF 문제 출제 및 운영</b><br>
      <sub>2024.08 ~ 2024.10</sub><br><br>
      실제 차량이 없어도 차량 해킹을 배울 수 있도록, 가상 CAN 환경에서 만든 공격 로그를 분석해 침해 원인을 찾아가는 CTF 문제를 출제하고 운영했습니다.<br><br>
      <b>결과</b> 문제 13개 개발과 검토 참여, 4일 동안 102명 접속<br>
      <b>기술</b> Linux, ICSim, Wireshark, Excel
    </td>
  </tr>
</table>

<sub>우주먼지 캐릭터 그림의 권리는 원작자에게 있습니다.</sub>
