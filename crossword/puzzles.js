(async () => {
    const base = new URL('./', document.currentScript.src);
    const list = document.getElementById('puzzles');
    try {
        const response = await fetch(new URL('puzzles.json', base), { cache: 'no-cache' });
        if (!response.ok) throw new Error(response.status);
        // 등록 순서는 최신순입니다. 파일명에 들어 있는 날짜와 무관하게 첫 항목을 엽니다.
        const puzzles = (await response.json()).map(({ file, title }) => {
            if (!/^cwp_[\w-]+\.html$/.test(file) || !title.trim()) {
                throw new Error('퍼즐 파일명 또는 제목을 확인하세요.');
            }
            return { href: new URL('cwp_list/' + file, base).href, title };
        });
        const latest = puzzles[0].href;
        if (!list) {
            location.replace(latest);
            return;
        }

        const styles = Array.from(list.children, link => link.className);
        const links = puzzles.map(({ href, title }, index) => {
            const link = document.createElement('a');
            link.className = styles[index % styles.length];
            link.href = href;
            link.textContent = title;
            return link;
        });
        list.replaceChildren(...links);
        document.getElementById('latest').href = latest;
    } catch (error) {
        // 기존 HTML의 목록 또는 목록으로 돌아가는 링크를 유지합니다.
        console.warn('최신 퍼즐 목록을 불러오지 못했습니다.', error);
    }
})();
// 2026-12-29 업데이트: 목록과 두 바로가기에 공통 등록 순서를 적용했습니다.
