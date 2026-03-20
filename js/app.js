const { createApp, ref, reactive, computed, nextTick } = Vue;

createApp({
    setup() {
        // 1. 核心状态
        const currentView = ref('home'); // 当前视图: home, training, overview
        const selectedCats = ref([]);    // 选中的猫咪
        const activeCatIndex = ref(0);   // 当前滑到的猫咪索引

        // 2. 曼喵列表数据 (对应你 assets/img/cats/ 里的文件名)
        const catList = [
            { id: 'shoulder', name: '今日练肩', img: 'cat-shoulder.jpg' },
            { id: 'arm', name: '今日练手臂', img: 'cat-arm.jpg' },
            { id: 'chest', name: '今日练胸', img: 'cat-chest.jpg' },
            { id: 'back', name: '今日练背', img: 'cat-back.jpg' },
            { id: 'belly', name: '今日练核心', img: 'cat-belly.jpg' },
            { id: 'leg', name: '今日练臀腿', img: 'cat-leg.jpg' }
        ];

        // 3. 动作库 (根据你的清单)
        const exerciseData = {
            '今日练臀腿': ['史密斯机深蹲', '杠铃硬拉', 'T杆硬拉', '壶铃硬拉', '哈克深蹲', '保加利亚蹲', '坐姿早安式体前屈', '哥萨克蹲', '坐姿髋外展', '龙门架绳索深蹲'],
            '今日练肩': ['坐姿推肩', '哑铃侧平举', '俯身哑铃侧平举', '蝴蝶机反向飞鸟', '派克俯卧撑', '绳索面拉'],
            '今日练手臂': ['直臂下压', '绳索下压'],
            '今日练胸': ['龙门架绳索夹胸', '卧推', '蝴蝶机夹胸'],
            '今日练背': ['高位下拉', '坐姿划船', '杠铃划船', '辅助引体向上', '引体向上'],
            '今日练核心': ['平板支撑', '斜板支撑', '死虫式', '狗鸟式', '龙门架绳索转体', '龙门架绳索抗旋']
        };

        // 4. 音效播放器
        const playAudio = (id) => {
            const audio = document.getElementById(`audio-${id}`);
            if (audio) {
                audio.currentTime = 0;
                audio.play().catch(e => console.log("音频播放需要用户交互", e));
            }
        };

        // 5. 首页交互逻辑
        const isSelected = (id) => selectedCats.value.some(c => c.id === id);

        const toggleSelect = (cat) => {
            const index = selectedCats.value.findIndex(c => c.id === cat.id);
            if (index > -1) {
                selectedCats.value.splice(index, 1);
                playAudio('tap');
            } else {
                if (selectedCats.value.length < 2) {
                    selectedCats.value.push(cat);
                    playAudio('tap');
                } else {
                    // 如果超过2个，替换掉第一个
                    selectedCats.value.shift();
                    selectedCats.value.push(cat);
                    playAudio('tap');
                }
            }
        };

        // 6. 开启训练
        let swiperInstance = null;
        const startTraining = () => {
            currentView.value = 'training';
            playAudio('cheers');
            
            // 必须在 DOM 更新后初始化 Swiper
            nextTick(() => {
                initSwiper();
            });
        };

        const initSwiper = () => {
            swiperInstance = new Swiper('.cat-swiper', {
                slidesPerView: 'auto',
                centeredSlides: true,
                spaceBetween: 20,
                on: {
                    slideChange: () => {
                        activeCatIndex.value = swiperInstance.activeIndex;
                        playAudio('swipe');
                    }
                }
            });
        };

        // 7. 计算当前显示的动作清单
        const currentExercises = computed(() => {
            if (selectedCats.value.length === 0) return [];
            const activeCat = selectedCats.value[activeCatIndex.value];
            return exerciseData[activeCat.name] || [];
        });

        const backToHome = () => {
            currentView.value = 'home';
            selectedCats.value = [];
        };

        const logSet = () => {
            playAudio('tap');
            // 这里以后接入数据保存逻辑
            alert("曼喵记下来了喵！");
        };

        const goToOverview = () => {
            alert("数据总览页正在建设中喵～");
        };

        return {
            currentView, catList, selectedCats, isSelected, 
            toggleSelect, startTraining, backToHome, 
            currentExercises, activeCatIndex, logSet, goToOverview
        };
    }
}).mount('#app');