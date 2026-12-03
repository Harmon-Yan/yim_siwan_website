const works = {
  misaeng: { index: '01', korean: '미생', title: '张克莱', quote: '“即使不是最耀眼的那一个，也依然在拼尽全力地活着。”', desc: '他把一个没有背景的职场新人演得如此真实：局促、诚恳，偶尔笨拙，却始终不肯放弃。这是许多人因为任时完而重新相信日常的开始。', image: 'https://c-ssl.duitang.com/uploads/blog/202102/05/20210205123304_21374.jpg' },
  strangers: { index: '02', korean: '타인은 지옥이다', title: '尹宗佑', quote: '“当恐惧开始吞噬日常，善良也会有另一副面孔。”', desc: '离开熟悉的少年感，他在这部心理惊悚剧里完成了一次令人不安的蜕变。每一分隐忍都让观众和角色一同失去安全感。', image: 'https://0.soompi.io/wp-content/uploads/2019/08/28125334/Strangers-From-Hell_3-XPN.jpg' },
  unlocked: { index: '03', korean: '스마트폰을 떨어뜨렸을 뿐인데', title: '吴俊英', quote: '“最可怕的恶意，往往藏在离我们最近的地方。”', desc: '冷静到近乎透明的危险感，是他这一次给出的惊喜。温和的外表与失控的内核，在他的表演中形成极具张力的反差。', image: 'https://images.plex.tv/photo?scale=1&size=large-1280&url=https%3A%2F%2Fimage.tmdb.org%2Ft%2Fp%2Foriginal%2F8XbMzvYE3KUNDW1jEHSCjM9t89n.jpg' },
  squid: { index: '04', korean: '오징어 게임 2', title: '李名基', quote: '“在选择与代价之间，谁都很难全身而退。”', desc: '面对极端环境，他把人物的摇摆、虚张声势和脆弱都落到了细节中。一个全新的角色面孔，也是一场大胆的冒险。', image: 'https://entertainimg.kbsmedia.co.kr/cms/uploads/PERSON_20231221144657_19b056f7d8c2ba140f1f25cc33e60a20.png' }
};
const feature = document.querySelector('#featureWork');
document.querySelectorAll('.work').forEach(button => {
  button.addEventListener('click', () => {
    const work = works[button.dataset.work];
    document.querySelectorAll('.work').forEach(item => { item.classList.remove('active'); item.setAttribute('aria-selected', 'false'); });
    button.classList.add('active'); button.setAttribute('aria-selected', 'true');
    feature.querySelector('.work-index').textContent = work.index;
    feature.querySelector('.feature-korean').textContent = work.korean;
    feature.querySelector('h3').textContent = work.title;
    feature.querySelector('.quote').textContent = work.quote;
    feature.querySelector('.feature-description').textContent = work.desc;
    const image = feature.querySelector('img'); image.style.opacity = '0';
    setTimeout(() => { image.src = work.image; image.style.opacity = '1'; }, 180);
  });
});
const favorite = document.querySelector('#favoriteButton');
favorite.addEventListener('click', () => { const saved = favorite.classList.toggle('saved'); favorite.querySelector('i').textContent = saved ? 'SAVED TO HEART' : 'ADD TO FAVORITES'; favorite.querySelector('span').textContent = saved ? '♥' : '♡'; });
