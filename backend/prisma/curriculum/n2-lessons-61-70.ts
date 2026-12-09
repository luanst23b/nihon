import { ExerciseType, JlptLevel } from '@prisma/client';
import type { CurriculumLessonSeed } from './types';

export const N2_LESSONS_61_70: CurriculumLessonSeed[] = [
  {
    level: JlptLevel.N2,
    order: 61,
    slug: 'n2-bai-61-thoi-diem-tuc-thi',
    title: 'Bài 61 · Khoảnh khắc tức thì & Diễn biến thời gian (N2)',
    summary:
      'Làm chủ bộ ngữ pháp thời gian đặc trưng JLPT N2: ～たとたん, ～か〜ないかのうちに, ～最中に và ～うちに.',
    isPro: true,
    objectives: [
      'Phân biệt ～たとたん (vừa mới X là ngay lập tức bất ngờ Y) và ～たばかり',
      'Sử dụng cặp ～か〜ないかのうちに diễn tả hai hành động gần như đồng thời',
      'Nắm 15 từ vựng nhịp sống đô thị, tin tức và giao thông N2',
    ],
    cultureTip:
      'Trong văn tường thuật tin tức và tiểu thuyết Nhật, ～たとたん luôn đi với sự kiện nằm ngoài kiểm soát hoặc bất ngờ ngay giây tiếp theo.',
    dialogue: [
      {
        speaker: 'Kenji',
        gender: 'male',
        segments: [
          { text: '電車を' },
          { text: '降', reading: 'お' },
          { text: 'りたとたん、' },
          { text: '土砂降', reading: 'どしゃぶ' },
          { text: 'りの雨が降り出しました。' },
        ],
        romaji: 'Densha o orita totan, doshaburi no ame ga furidashimashita.',
        meaningVi: 'Ngay khoảnh khắc vừa bước xuống tàu, trời đổ mưa như trút nước.',
      },
      {
        speaker: 'Aoi',
        gender: 'female',
        segments: [
          { text: '暗', reading: 'くら' },
          { text: 'くならないうちに、早く帰りましょう。' },
        ],
        romaji: 'Kuraku naranai uchi ni, hayaku kaerimashou.',
        meaningVi: 'Nhân lúc trời chưa tối hẳn, chúng ta về sớm thôi.',
      },
    ],
    vocabulary: [
      { word: '瞬間', reading: 'しゅんかん', romaji: 'shunkan', sinoVi: 'THUẤN GIAN', meaningVi: 'Khoảnh khắc', exampleJp: 'ドアを開けた瞬間、驚いた。', exampleVi: 'Khoảnh khắc mở cửa tôi đã giật mình.' },
      { word: '直後', reading: 'ちょくご', romaji: 'chokugo', sinoVi: 'TRỰC HẬU', meaningVi: 'Ngay sau khi', exampleJp: '地震の直後に停電した。', exampleVi: 'Ngay sau động đất thì mất điện.' },
      { word: '停電', reading: 'ていでん', romaji: 'teiden', sinoVi: 'ĐÌNH ĐIỆN', meaningVi: 'Mất điện', exampleJp: '作業の最中に停電が起きた。', exampleVi: 'Đang làm việc giữa chừng thì bị mất điện.' },
      { word: '土砂降り', reading: 'どしゃぶり', romaji: 'doshaburi', sinoVi: 'THỔ SA HÀNG', meaningVi: 'Mưa như trút nước', exampleJp: '外に出たとたん土砂降りになった。', exampleVi: 'Vừa bước ra ngoài thì mưa xối xả.' },
      { word: 'ベル', reading: 'べる', romaji: 'beru', sinoVi: 'CHUÔNG', meaningVi: 'Chuông báo', exampleJp: '授業が終わるか終わらないかのうちに飛び出した。', exampleVi: 'Chuông hết tiết vừa dứt là chạy vọt ra.' },
      { word: '最中', reading: 'さいちゅう', romaji: 'saichuu', sinoVi: 'TỐI TRUNG', meaningVi: 'Ngay lúc đang...', exampleJp: '会議の最中に携帯が鳴った。', exampleVi: 'Đang giữa cuộc họp thì điện thoại reo.' },
      { word: '意識', reading: 'いしき', romaji: 'ishiki', sinoVi: 'Ý THỨC', meaningVi: 'Ý thức, nhận thức', exampleJp: 'ベッドに入ったとたん意識を失った。', exampleVi: 'Vừa đặt lưng xuống giường là ngủ thiếp ngay.' },
      { word: '飛び出す', reading: 'とびだす', romaji: 'tobidasu', sinoVi: 'PHI XUẤT', meaningVi: 'Chạy vọt ra', exampleJp: 'チャイムが鳴るや否や飛び出した。', exampleVi: 'Vừa reo chuông đã lao ra ngay.' },
      { word: '目覚める', reading: 'めざめる', romaji: 'mezameru', sinoVi: 'MỤC GIÁC', meaningVi: 'Tỉnh giấc', exampleJp: '朝日が差したとたん目覚めた。', exampleVi: 'Ánh nắng vừa lọt vào là tỉnh giấc.' },
      { word: '緊張', reading: 'きんちょう', romaji: 'kinchou', sinoVi: 'KHẨN TRƯƠNG', meaningVi: 'Căng thẳng', exampleJp: '本番の最中は緊張しっぱなしだった。', exampleVi: 'Trong lúc thi thật lúc nào cũng căng thẳng.' },
      { word: '展開', reading: 'てんかい', romaji: 'tenkai', sinoVi: 'TRIỂN KHAI', meaningVi: 'Diễn biến, triển khai', exampleJp: '物語が急展開した。', exampleVi: 'Câu chuyện chuyển biến bất ngờ.' },
      { word: 'チャンス', reading: 'ちゃんす', romaji: 'chansu', sinoVi: 'CƠ HỘI', meaningVi: 'Cơ hội', exampleJp: '若いうちにいろいろな経験をするべきだ。', exampleVi: 'Nhân lúc còn trẻ nên trải nghiệm nhiều thứ.' },
      { word: '到着', reading: 'とうちゃく', romaji: 'touchaku', sinoVi: 'ĐÁO TRƯỚC', meaningVi: 'Đến nơi', exampleJp: '空港に到着した途端、電話が鳴った。', exampleVi: 'Vừa tới sân bay thì chuông điện thoại reo.' },
      { word: '集中', reading: 'しゅうちゅう', romaji: 'shuuchuu', sinoVi: 'TẬP TRUNG', meaningVi: 'Tập trung', exampleJp: '勉強している最中に邪魔された。', exampleVi: 'Đang tập trung học thì bị làm phiền.' },
      { word: '冷める', reading: 'さめる', romaji: 'sameru', sinoVi: 'LÃNH', meaningVi: 'Nguội lạnh đi', exampleJp: '料理が冷めないうちに食べよう。', exampleVi: 'Ăn đi nhân lúc đồ ăn chưa nguội.' },
    ],
    grammar: [
      {
        pattern: '〜たとたん（に）',
        meaningVi: 'Ngay khoảnh khắc vừa mới V thì lập tức (chuyện bất ngờ xảy ra)',
        structure: 'Vた + とたん(に)',
        explanation:
          'Bản chất: Hai sự việc xảy ra nối tiếp ngay tức khắc, vế sau thường mang tính bất ngờ, nằm ngoài ý muốn (không dùng câu mệnh lệnh hay ý chí của bản thân ở vế sau).',
        examples: [
          { jp: '立ち上がったとたん、めまいがした。', vi: 'Vừa mới đứng dậy lập tức thấy chóng mặt.' },
          { jp: '窓を開けたとたん、冷たい風が入ってきた。', vi: 'Vừa mở cửa sổ là gió lạnh ùa vào ngay.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án đúng: お酒を（　）とたん、顔が真っ赤になった。',
            options: ['飲んだ', '飲む', '飲んで', '飲もう'],
            correctAnswer: '飲んだ',
            explanation: 'Cấu trúc cố định Vた + とたん (vừa uống xong là đỏ mặt ngay).',
          },
        ],
      },
      {
        pattern: '〜か〜ないかのうちに',
        meaningVi: 'Vừa mới V (chưa kịp dứt hẳn) thì đã...',
        structure: 'Vる / Vた + か + Vない + かのうちに',
        explanation:
          'Bản chất: Diễn tả khoảng thời gian gần như bằng 0 giữa hai sự việc. Ví dụ: "Chữ vừa viết xong hay chưa kịp xong thì...".',
        examples: [
          { jp: '授業が終わるか終わらないかのうちに、学生は教室を出た。', vi: 'Tiết học vừa mới dứt (còn chưa kịp hết hẳn) sinh viên đã bước ra khỏi lớp.' },
          { jp: '布団に入るか入らないかのうちに眠ってしまった。', vi: 'Vừa mới chui vào chăn chưa kịp ấm đã ngủ mất.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành cấu trúc N2: ベルが鳴るか（　）うちに、みんな帰り始めた。',
            options: ['鳴らないかの', '鳴ったかの', '鳴るかの', '鳴っていたの'],
            correctAnswer: '鳴らないかの',
            explanation: 'Vる + か + Vないかのうちに là cấu trúc song hành chuẩn mực N2.',
          },
        ],
      },
      {
        pattern: '〜最中に（さいちゅうに）',
        meaningVi: 'Đúng lúc đang giữa chừng V thì (bị gián đoạn)',
        structure: 'Vている / Nの + 最中に',
        explanation:
          'Bản chất: Một hành động đang diễn ra ở cao trào thì bất ngờ có yếu tố bên ngoài chen vào làm gián đoạn.',
        examples: [
          { jp: '大事なスピーチの最中にマイクが故障した。', vi: 'Đúng lúc bài phát biểu quan trọng đang diễn ra thì micro hỏng.' },
          { jp: '食事をしている最中に電話がかかってきた。', vi: 'Đang giữa bữa ăn thì có điện thoại gọi tới.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn từ nối thích hợp: テストの（　）に、消しゴムを落としてしまった。',
            options: ['最中', 'とたん', 'あまり', 'とおり'],
            correctAnswer: '最中',
            explanation: 'Danh từ + の最中に diễn tả đúng lúc đang làm bài thi.',
          },
        ],
      },
      {
        pattern: '〜うちに（N2 sắc thái chuyển biến）',
        meaningVi: 'Trong lúc vẫn còn... (trước khi trạng thái thay đổi)',
        structure: 'Vている / Vない / Aい / Naな / Nの + うちに',
        explanation:
          'Bản chất: Hai cách dùng N2: (1) Tranh thủ làm V trước khi trạng thái hiện tại biến mất; (2) Trong quá trình kéo dài V, trạng thái kia tự nhiên nảy sinh (読んでいるうちに).',
        examples: [
          { jp: '忘れないうちにメモしておきます。', vi: 'Nhân lúc chưa quên tôi ghi chú lại ngay.' },
          { jp: '練習しているうちに、だんだん楽しくなってきた。', vi: 'Trong lúc tập luyện, dần dần tôi thấy vui hẳn lên.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền dạng đúng: 話している（　）、緊張がほぐれてきた。',
            options: ['うちに', 'とたんに', '最中に', 'くせに'],
            correctAnswer: 'うちに',
            explanation: 'Quá trình dần bớt căng thẳng trong khi trò chuyện dùng ～ているうちに.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N2,
    order: 62,
    slug: 'n2-bai-62-ly-do-van-viet-n2',
    title: 'Bài 62 · Lý do Trang trọng & Văn viết N2',
    summary:
      'Phân biệt sắc thái nguyên nhân trong thông báo, báo chí và luận văn N2: ～につき, ～ことから, ～ゆえに và ～ものだから.',
    isPro: true,
    objectives: [
      'Đọc hiểu nhanh các bảng thông báo công cộng bằng ～につき ("Vì lý do...")',
      'Dùng ～ことから diễn tả cơ sở đặt tên hoặc suy luận nguồn gốc sự việc',
      'Nắm sắc thái phân trần ～ものだから và văn viết trang trọng ～ゆえに',
    ],
    cultureTip:
      'Trên biển báo công trường, thang máy hay cửa tiệm ở Nhật, bạn sẽ thấy bảng 「清掃中につき、使用できません」 ("Vì đang vệ sinh nên không sử dụng được").',
    dialogue: [
      {
        speaker: 'Nhân viên nhà ga',
        gender: 'male',
        segments: [
          { text: 'ただいま' },
          { text: '点検作業', reading: 'てんけんさぎょう' },
          { text: 'につき、エレベーターは' },
          { text: '停止', reading: 'ていし' },
          { text: 'しております。' },
        ],
        romaji: 'Tadaima tenken sagyou ni tsuki, erebeetaa wa teishi shite orimasu.',
        meaningVi: 'Hiện tại do đang bảo trì nên thang máy tạm ngừng hoạt động.',
      },
      {
        speaker: 'Haruka',
        gender: 'female',
        segments: [
          { text: '道に迷ったものだから、少し遅れてしまいました。' },
        ],
        romaji: 'Michi ni mayotta mono dakara, sukoshi okurete shimaimashita.',
        meaningVi: 'Tại vì tôi bị lạc đường nên mới tới trễ một chút ạ.',
      },
    ],
    vocabulary: [
      { word: '改装', reading: 'かいそう', romaji: 'kaisou', sinoVi: 'CẢI TRANG', meaningVi: 'Tu sửa, cải tạo nội thất', exampleJp: '店内改装につき、臨時休業いたします。', exampleVi: 'Do tu sửa cửa hàng, chúng tôi tạm nghỉ.' },
      { word: '点検', reading: 'てんけん', romaji: 'tenken', sinoVi: 'ĐIỂM KIỂM', meaningVi: 'Kiểm tra, bảo trì', exampleJp: '定期点検のため一時停止します。', exampleVi: 'Tạm dừng do kiểm tra định kỳ.' },
      { word: '由来', reading: 'ゆらい', romaji: 'yurai', sinoVi: 'DO LAI', meaningVi: 'Nguồn gốc, lai lịch', exampleJp: '形が似ていることから、この名前が由来した。', exampleVi: 'Bắt nguồn từ việc hình dáng giống nhau.' },
      { word: '貧しい', reading: 'まずしい', romaji: 'mazushii', sinoVi: 'BẦN', meaningVi: 'Nghèo khổ', exampleJp: '貧しさゆえに苦労した少年時代。', exampleVi: 'Tuổi thơ vất vả vì cảnh nghèo.' },
      { word: '過信', reading: 'かしん', romaji: 'kashin', sinoVi: 'QUÁ TÍN', meaningVi: 'Quá tự tin, chủ quan', exampleJp: '過信ゆえのミスだった。', exampleVi: 'Lỗi sai do quá chủ quan.' },
      { word: '臨時', reading: 'りんじ', romaji: 'rinji', sinoVi: 'LÂM THỜI', meaningVi: 'Tạm thời, bất thường', exampleJp: '台風につき臨時休業します。', exampleVi: 'Nghỉ đột xuất vì bão.' },
      { word: '休業', reading: 'きゅうぎょう', romaji: 'kyuugyou', sinoVi: 'HƯU NGHIỆP', meaningVi: 'Nghỉ kinh doanh', exampleJp: '本日は定休日につき休業です。', exampleVi: 'Hôm nay là ngày nghỉ định kỳ.' },
      { word: '混雑', reading: 'こんざつ', romaji: 'konzatsu', sinoVi: 'HỖN TẠP', meaningVi: 'Đông đúc, hỗn tạp', exampleJp: '通勤時間帯は混雑する。', exampleVi: 'Giờ đi làm rất đông đúc.' },
      { word: '特徴的', reading: 'とくちょうてき', romaji: 'tokuchouteki', sinoVi: 'ĐẶC TRƯNG ĐÍCH', meaningVi: 'Mang tính đặc trưng', exampleJp: '色が赤いことから名付けられた。', exampleVi: 'Được đặt tên từ đặc điểm có màu đỏ.' },
      { word: '弁解', reading: 'べんかい', romaji: 'benkai', sinoVi: 'BIỆN GIẢI', meaningVi: 'Thanh minh, bào chữa', exampleJp: '子どもだからといって弁解ばかりするな。', exampleVi: 'Đừng chỉ biện minh mãi thế.' },
      { word: '誠実', reading: 'せいじつ', romaji: 'seijitsu', sinoVi: 'THÀNH THỰC', meaningVi: 'Chân thành, trung thực', exampleJp: '誠実な人柄ゆえに信頼されている。', exampleVi: 'Được tin cậy chính bởi nhân cách chân thành.' },
      { word: '誤り', reading: 'あやまり', romaji: 'ayamari', sinoVi: 'NGỘ', meaningVi: 'Sai sót, lỗi lầm', exampleJp: '小さな誤りから大きな事故につながった。', exampleVi: 'Từ sai sót nhỏ dẫn tới tai nạn lớn.' },
      { word: '事情', reading: 'じじょう', romaji: 'jijou', sinoVi: 'SỰ TÌNH', meaningVi: 'Hoàn cảnh, lý do riêng', exampleJp: '家庭の事情により退職する。', exampleVi: 'Nghỉ việc vì lý do gia đình.' },
      { word: '名付ける', reading: 'なづける', romaji: 'nazukeru', sinoVi: 'DANH PHÓ', meaningVi: 'Đặt tên', exampleJp: '富士山に似ていることから「小富士」と名付けられた。', exampleVi: 'Vì giống núi Phú Sĩ nên được đặt tên là Tiểu Phú Sĩ.' },
      { word: '遠慮', reading: 'えんりょ', romaji: 'enryo', sinoVi: 'VIỄN LỰ', meaningVi: 'Ngần ngại, giữ kẽ', exampleJp: '車内での通話はご遠慮ください。', exampleVi: 'Xin vui lòng hạn chế gọi điện trên tàu.' },
    ],
    grammar: [
      {
        pattern: '〜につき',
        meaningVi: 'Vì lý do N (biển báo, thông báo chính thức)',
        structure: 'N + につき',
        explanation:
          'Bản chất: Chỉ lý do dùng cực phổ biến trên biển hiệu, giấy báo cửa hàng, thông báo công sở.\nChú ý: Không nhầm với nghĩa khác của につき ("trên mỗi đơn vị", vd: 一人につき1000円).',
        examples: [
          { jp: '店内改装につき、今月末までお休みします。', vi: 'Do tu sửa cửa hàng nên xin nghỉ đến cuối tháng này.' },
          { jp: '工事中につき、立ち入り禁止。', vi: 'Đang thi công nên cấm vào.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Biển báo tại công viên: 芝生保護（　）、立ち入りをご遠慮ください。',
            options: ['につき', 'ことから', 'ものだから', 'わりに'],
            correctAnswer: 'につき',
            explanation: 'Văn phong thông báo biển báo với danh từ dùng Nにつき.',
          },
        ],
      },
      {
        pattern: '〜ことから',
        meaningVi: 'Từ việc X mà dẫn đến tên gọi / suy đoán Y',
        structure: 'V/A(thông thường) · Naな · Nである + ことから',
        explanation:
          'Bản chất: Giải thích nguồn gốc đặt tên, biệt danh hoặc cơ sở để nhận định điều gì đó.',
        examples: [
          { jp: '形が星に似ていることから「スターフルーツ」と呼ばれる。', vi: 'Vì hình dáng giống ngôi sao nên được gọi là Starfruit (khế).' },
          { jp: '道が濡れていることから、夜中に雨が降ったとわかる。', vi: 'Từ việc đường ướt có thể biết đêm qua trời đã mưa.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án chuẩn nguồn gốc tên gọi: いつも笑顔である（　）、彼女は「太陽」と呼ばれている。',
            options: ['ことから', 'につき', 'くせに', 'とたんに'],
            correctAnswer: 'ことから',
            explanation: 'Nêu nguồn gốc cách gọi / tên gọi dùng ことから.',
          },
        ],
      },
      {
        pattern: '〜ゆえに / 〜ゆえの',
        meaningVi: 'Chính vì N / Do nguyên nhân (văn phong văn học, trang trọng)',
        structure: 'N(の) / V(thông thường) + ゆえに',
        explanation:
          'Bản chất: Trang trọng, mang tính văn chương hơn ために. N + ゆえの + N là cụm danh từ rất hay gặp trong bài đọc N2.',
        examples: [
          { jp: '経験不足ゆえに、判断を誤ってしまった。', vi: 'Chính bởi thiếu kinh nghiệm nên đã phán đoán sai.' },
          { jp: '若さゆえの過ちだった。', vi: 'Đó là sai lầm của tuổi trẻ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành cụm văn viết: 愛（　）苦しみもまた深い。',
            options: ['ゆえの', 'につき', 'ばかり', 'ものだから'],
            correctAnswer: 'ゆえの',
            explanation: 'Danh từ + ゆえの + Danh từ ("nỗi khổ chính vì yêu mà có").',
          },
        ],
      },
      {
        pattern: '〜ものだから / 〜もので',
        meaningVi: 'Tại vì... (dùng để giải thích, phân trần lý do với sắc thái xin lỗi)',
        structure: 'V/A(thông thường) · Naな · Nな + ものだから',
        explanation:
          'Bản chất: Dùng trong văn nói khi muốn biện minh/trình bày lý do cho lỗi nhỏ hoặc kết quả ngoài dự định (hội thoại thực tế hay rút gọn thành もんだから).',
        examples: [
          { jp: 'あまりにおいしかったものだから、つい食べすぎてしまいました。', vi: 'Tại ngon quá mức nên lỡ ăn nhiều mất rồi.' },
          { jp: '急いでいたもので、傘を忘れてきてしまいました。', vi: 'Tại lúc đó vội quá nên tôi quên mất ô.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hội thoại giải thích trễ giờ: バスがなかなか来なかった（　）、遅れてすみません。',
            options: ['ものですから', 'ことから', 'ゆえに', 'はずですから'],
            correctAnswer: 'ものですから',
            explanation: 'Phân trần lịch sự với người nghe trong hội thoại -> ものですから.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N2,
    order: 63,
    slug: 'n2-bai-63-dieu-kien-va-gioi-han-n2',
    title: 'Bài 63 · Điều kiện Khắt khe & Giới hạn N2',
    summary:
      'Làm chủ điều kiện bắt buộc trước khi tiến hành (〜ないことには), điều kiện giới hạn (〜限り) và sau khi hoàn tất (〜上で・〜次第).',
    isPro: true,
    objectives: [
      'Dùng ～ないことには ("nếu chưa làm X thì không thể Y") chuẩn ngữ cảnh N2',
      'Phân biệt ～限り ("trong phạm vi còn...") và ～上で ("sau khi làm X rồi mới Y")',
      'Nắm 15 từ vựng thủ tục hành chính, kinh doanh và thương lượng N2',
    ],
    cultureTip:
      'Trong email doanh nghiệp Nhật, câu 「確認次第、ご連絡いたします」(Ngay khi xác nhận xong tôi sẽ liên lạc lại) là mẫu kết thúc thư chuẩn mực nhất.',
    dialogue: [
      {
        speaker: 'Khách hàng',
        gender: 'male',
        segments: [
          { text: '契約書', reading: 'けいやくしょ' },
          { text: 'の内容を確認した上で、' },
          { text: '署名', reading: 'しょめい' },
          { text: 'します。' },
        ],
        romaji: 'Keiyakusho no naiyou o kakunin shita ue de, shomei shimasu.',
        meaningVi: 'Sau khi kiểm tra kỹ nội dung hợp đồng, tôi sẽ ký tên.',
      },
      {
        speaker: 'Phụ trách',
        gender: 'female',
        segments: [
          { text: '承知しました。' },
          { text: '書類', reading: 'しょるい' },
          { text: 'が届き次第、手続きを進めます。' },
        ],
        romaji: 'Shouchi shimashita. Shorui ga todoki shidai, tetsuzuki o susumemasu.',
        meaningVi: 'Đã rõ ạ. Ngay khi hồ sơ đến nơi, chúng tôi sẽ tiến hành thủ tục.',
      },
    ],
    vocabulary: [
      { word: '契約', reading: 'けいやく', romaji: 'keiyaku', sinoVi: 'KHẾ ƯỚC', meaningVi: 'Hợp đồng', exampleJp: '条件をよく読んだ上で契約する。', exampleVi: 'Đọc kỹ điều kiện rồi mới ký hợp đồng.' },
      { word: '署名', reading: 'しょめい', romaji: 'shomei', sinoVi: 'THƯ DANH', meaningVi: 'Ký tên', exampleJp: 'こちらにご署名をお願いします。', exampleVi: 'Xin vui lòng ký tên vào đây.' },
      { word: '手続き', reading: 'てつづき', romaji: 'tetsuzuki', sinoVi: 'THỦ TỤC', meaningVi: 'Thủ tục', exampleJp: 'ビザの更新手続きを行う。', exampleVi: 'Thực hiện thủ tục gia hạn visa.' },
      { word: '許可', reading: 'きょか', romaji: 'kyoka', sinoVi: 'HỨA KHẢ', meaningVi: 'Sự cho phép', exampleJp: '親の許可を得ないことには参加できない。', exampleVi: 'Nếu chưa được bố mẹ cho phép thì không tham gia được.' },
      { word: '状況', reading: 'じょうきょう', romaji: 'joukyou', sinoVi: 'TRẠNG HUỐNG', meaningVi: 'Tình huống', exampleJp: '状況が変わり次第お知らせします。', exampleVi: 'Sẽ báo ngay khi tình hình thay đổi.' },
      { word: '登録', reading: 'とうろく', romaji: 'touroku', sinoVi: 'ĐĂNG LỤC', meaningVi: 'Đăng ký', exampleJp: '登録を済ませた上でご利用ください。', exampleVi: 'Vui lòng sử dụng sau khi hoàn tất đăng ký.' },
      { word: '確認', reading: 'かくにん', romaji: 'kakunin', sinoVi: 'XÁC NHẬN', meaningVi: 'Xác nhận', exampleJp: '上司に確認次第お返事します。', exampleVi: 'Sẽ hồi âm ngay sau khi xác nhận với cấp trên.' },
      { word: '維持', reading: 'いじ', romaji: 'iji', sinoVi: 'DUY TRÌ', meaningVi: 'Duy trì', exampleJp: '体力が続く限り走り続けたい。', exampleVi: 'Chừng nào thể lực còn cho phép tôi vẫn muốn chạy.' },
      { word: '納得', reading: 'なっとく', romaji: 'nattoku', sinoVi: 'NẠP ĐẮC', meaningVi: 'Đồng thuận', exampleJp: '双方が納得した上で決定した。', exampleVi: 'Quyết định sau khi hai bên cùng đồng thuận.' },
      { word: '実現', reading: 'じつげん', romaji: 'jitsugen', sinoVi: 'THỰC HIỆN', meaningVi: 'Thực hiện hóa', exampleJp: '行動しないことには夢は実現しない。', exampleVi: 'Không hành động thì ước mơ không thành hiện thực.' },
      { word: '範囲', reading: 'はんい', romaji: 'hani', sinoVi: 'PHẠM VI', meaningVi: 'Phạm vi', exampleJp: '私が知っている限り、問題はない。', exampleVi: 'Trong phạm vi tôi biết thì không có vấn đề gì.' },
      { word: '検討', reading: 'けんとう', romaji: 'kentou', sinoVi: 'KIỂM THẢO', meaningVi: 'Xem xét, cân nhắc', exampleJp: '予算を検討した上で返事をする。', exampleVi: 'Cân nhắc ngân sách xong rồi trả lời.' },
      { word: '現場', reading: 'げんば', romaji: 'genba', sinoVi: 'HIỆN TRƯỜNG', meaningVi: 'Hiện trường', exampleJp: '実際に見ないことには判断できない。', exampleVi: 'Chưa xem trực tiếp thì không thể phán đoán được.' },
      { word: '努力', reading: 'どりょく', romaji: 'doryoku', sinoVi: 'NỖ LỰC', meaningVi: 'Nỗ lực', exampleJp: '命ある限り努力を惜しまない。', exampleVi: 'Chừng nào còn sống vẫn không ngừng nỗ lực.' },
      { word: '到着', reading: 'とうちゃく', romaji: 'touchaku', sinoVi: 'ĐÁO TRƯỚC', meaningVi: 'Tới nơi', exampleJp: '荷物が到着次第ご連絡ください。', exampleVi: 'Khi hàng tới nơi xin hãy liên hệ ngay.' },
    ],
    grammar: [
      {
        pattern: '〜ないことには',
        meaningVi: 'Nếu không V thì không thể... (điều kiện tiên quyết)',
        structure: 'Vない / Aくない / Naでない + ことには〜ない',
        explanation:
          'Bản chất: Vế sau luôn ở thể phủ định (できない, わからない, 始まらない). Khẳng định điều kiện tiên quyết không thể thiếu.',
        examples: [
          { jp: '実際に食べてみないことには、おいしいかどうかわからない。', vi: 'Nếu chưa ăn thử thì không thể biết có ngon hay không.' },
          { jp: 'もっとお金が貯まらないことには、店は開けない。', vi: 'Nếu chưa tích đủ tiền hơn nữa thì chưa mở tiệm được.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu điều kiện tiên quyết: 本人に直接（　）、本当の原因はわからない。',
            options: ['聞かないことには', '聞いた上で', '聞き次第', '聞く限り'],
            correctAnswer: '聞かないことには',
            explanation: 'Vế sau phủ định (わからない) + điều kiện tiên quyết dùng Vないことには.',
          },
        ],
      },
      {
        pattern: '〜限り（かぎり）',
        meaningVi: 'Chừng nào còn... / Trong phạm vi...',
        structure: 'Vる / Vている / Nの + 限り',
        explanation:
          'Bản chất: (1) Miễn là điều kiện X còn tồn tại thì Y vẫn duy trì (体が丈夫な限り); (2) Giới hạn phạm vi tri thức (私の知っている限り "Theo như tôi biết").',
        examples: [
          { jp: '大きな事故が起きない限り、電車は時刻どおり動きます。', vi: 'Miễn không xảy ra tai nạn lớn, tàu vẫn chạy đúng giờ.' },
          { jp: '私が調べた限りでは、そのようなデータはありませんでした。', vi: 'Trong phạm vi tôi tra cứu thì không có dữ liệu như vậy.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền mẫu giới hạn tri thức: 私の知る（　）、彼はそんな人ではない。',
            options: ['限り', '次第', '上で', 'とたん'],
            correctAnswer: '限り',
            explanation: '私の知る限り nghĩa là "theo những gì tôi biết".',
          },
        ],
      },
      {
        pattern: '〜上で（うえで）',
        meaningVi: 'Sau khi làm xong V rồi mới... / Trên phương diện...',
        structure: 'Vた / Nの + 上で',
        explanation:
          'Bản chất: Bước chuẩn bị ở vế 1 (cần thiết để làm vế 2 một cách thận trọng) hoàn tất xong mới tiến hành bước 2 (ví dụ: đọc kỹ rồi mới ký).',
        examples: [
          { jp: '家族とよく相談した上で、進路を決めました。', vi: 'Sau khi bàn bạc kỹ với gia đình, tôi mới quyết định hướng đi.' },
          { jp: '健康管理の上で、食事はとても重要です。', vi: 'Trên phương diện quản lý sức khỏe, bữa ăn rất quan trọng.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Thứ tự bước chuẩn bị: よく（　）上で、お返事いたします。',
            options: ['検討した', '検討する', '検討しない', '検討して'],
            correctAnswer: '検討した',
            explanation: 'Vた + 上で ("sau khi cân nhắc kỹ xong").',
          },
        ],
      },
      {
        pattern: '〜次第（しだい）',
        meaningVi: 'Ngay sau khi V... (trang trọng) / Tùy thuộc vào N',
        structure: 'Vます(bỏ ます) + 次第 | N + 次第だ',
        explanation:
          'Bản chất: Hai cách dùng: (1) Vます + 次第 "ngay lập tức sau khi V xong sẽ làm bước tiếp theo"; (2) N + 次第だ "Tùy thuộc vào N".',
        examples: [
          { jp: '会場の準備ができ次第、入場を始めます。', vi: 'Ngay khi chuẩn bị hội trường xong sẽ bắt đầu cho vào cửa.' },
          { jp: '成功するかどうかはあなたの努力次第です。', vi: 'Thành công hay không tùy thuộc vào nỗ lực của bạn.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Email công việc: 準備が（　）、メールをお送りします。',
            options: ['整い次第', '整う次第', '整った次第', '整って次第'],
            correctAnswer: '整い次第',
            explanation: 'Thể ます bỏ ます (整います -> 整い) + 次第.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N2,
    order: 64,
    slug: 'n2-bai-64-nghich-ly-doi-chieu-n2',
    title: 'Bài 64 · Đối chiếu, Hai mặt & Nghịch lý N2',
    summary:
      'Phân tích vấn đề đa chiều bằng ～反面 (mặt trái), ～一方で (một mặt khác) và ～ながら（も） (tuy vậy nhưng vẫn).',
    isPro: true,
    objectives: [
      'Viết bài nghị luận cân bằng hai mặt lợi – hại bằng ～反面 và ～一方で',
      'Nắm vững sắc thái nhượng bộ cao cấp của ～ながら（も）',
      'Mở rộng vốn từ phân tích kinh tế, công nghệ và đời sống N2',
    ],
    cultureTip:
      'Trong đề viết luận hay đọc hiểu JLPT N2, cấu trúc 「〜というメリットがある反面、〜というデメリットもある」 xuất hiện gần như ở mọi bài phân tích xã hội.',
    dialogue: [
      {
        speaker: 'Giáo sư',
        gender: 'male',
        segments: [
          { text: 'AIは' },
          { text: '業務', reading: 'ぎょうむ' },
          { text: 'を' },
          { text: '効率化', reading: 'こうりつか' },
          { text: 'する反面、プライバシーの' },
          { text: '課題', reading: 'かだい' },
          { text: 'も' },
          { text: '抱', reading: 'かか' },
          { text: 'えています。' },
        ],
        romaji: 'AI wa gyoumu o kouritsuka suru hanmen, puraibashii no kadai mo kakaete imasu.',
        meaningVi: 'AI một mặt giúp nâng cao hiệu suất công việc, nhưng mặt khác cũng tồn tại bài toán về quyền riêng tư.',
      },
    ],
    vocabulary: [
      { word: '効率化', reading: 'こうりつか', romaji: 'kouritsuka', sinoVi: 'HIỆU SUẤT HÓA', meaningVi: 'Tối ưu hiệu suất', exampleJp: 'DXにより業務の効率化が進んだ。', exampleVi: 'Hiệu suất công việc tăng nhờ chuyển đổi số.' },
      { word: '長所', reading: 'ちょうしょ', romaji: 'chousho', sinoVi: 'TRƯỜNG SỞ', meaningVi: 'Ưu điểm', exampleJp: '誰にでも長所がある一方で短所もある。', exampleVi: 'Ai cũng có ưu điểm và mặt khác là khuyết điểm.' },
      { word: '短所', reading: 'たんしょ', romaji: 'tansho', sinoVi: 'ĐOẢN SỞ', meaningVi: 'Nhược điểm', exampleJp: '慎重な反面、決断が遅いという短所がある。', exampleVi: 'Thận trọng nhưng mặt trái là quyết định chậm.' },
      { word: '課題', reading: 'かだい', romaji: 'kadai', sinoVi: 'KHÓA ĐỀ', meaningVi: 'Vấn đề cần giải quyết', exampleJp: '便利な反面、安全性の課題が残る。', exampleVi: 'Tiện lợi nhưng mặt khác vẫn còn vấn đề an toàn.' },
      { word: '都市部', reading: 'としぶ', romaji: 'toshibu', sinoVi: 'ĐÔ THỊ BỘ', meaningVi: 'Khu vực thành thị', exampleJp: '都市部が栄える一方で、地方の過疎化が進む。', exampleVi: 'Thành thị phát triển trong khi nông thôn thưa dân.' },
      { word: '過疎化', reading: 'かそか', romaji: 'kasoka', sinoVi: 'QUÁ SƠ HÓA', meaningVi: 'Sự suy giảm dân số vùng quê', exampleJp: '地方の過疎化対策が急がれている。', exampleVi: 'Biện pháp chống thưa dân vùng quê đang cấp bách.' },
      { word: '残念', reading: 'ざんねん', romaji: 'zannen', sinoVi: 'TÀN NIỆM', meaningVi: 'Đáng tiếc', exampleJp: '残念ながら参加できません。', exampleVi: 'Đáng tiếc là tôi không thể tham gia.' },
      { word: '負担', reading: 'ふたん', romaji: 'futan', sinoVi: 'PHỤ ĐẢM', meaningVi: 'Gánh nặng', exampleJp: '収入が増えた反面、負担も増した。', exampleVi: 'Thu nhập tăng nhưng gánh nặng cũng tăng.' },
      { word: '貢献', reading: 'こうけん', romaji: 'kouken', sinoVi: 'CỐNG HIẾN', meaningVi: 'Đóng góp', exampleJp: '地域社会に貢献しつつビジネスを広げる。', exampleVi: 'Mở rộng kinh doanh đồng thời cống hiến cho cộng đồng.' },
      { word: 'メリット', reading: 'めりっと', romaji: 'meritto', sinoVi: 'ƯU ĐIỂM', meaningVi: 'Lợi ích, ưu điểm', exampleJp: '在宅勤務には多くのメリットがある。', exampleVi: 'Làm việc từ xa có nhiều lợi ích.' },
      { word: 'デメリット', reading: 'でめりっと', romaji: 'demeritto', sinoVi: 'NHƯỢC ĐIỂM', meaningVi: 'Bất lợi', exampleJp: 'コミュニケーション不足というデメリットもある。', exampleVi: 'Cũng có bất lợi là thiếu giao tiếp.' },
      { word: '慎重', reading: 'しんちょう', romaji: 'shinchou', sinoVi: 'THẬN TRỌNG', meaningVi: 'Thận trọng', exampleJp: '彼は若いながらも考え方が慎重だ。', exampleVi: 'Dù còn trẻ nhưng suy nghĩ cậu ấy rất thận trọng.' },
      { word: '抱える', reading: 'かかえる', romaji: 'kakaeru', sinoVi: 'BÃO', meaningVi: 'Ôm, gánh vác (vấn đề)', exampleJp: '企業は人材不足の悩みを抱えている。', exampleVi: 'Doanh nghiệp đang đối mặt nỗi lo thiếu nhân lực.' },
      { word: '発展', reading: 'はってん', romaji: 'hatten', sinoVi: 'PHÁT TRIỂN', meaningVi: 'Phát triển', exampleJp: '産業が発展する一方、環境破壊も起きた。', exampleVi: 'Công nghiệp phát triển song song với tàn phá môi trường.' },
      { word: '満足', reading: 'まんぞく', romaji: 'manzoku', sinoVi: 'MÃN TÚC', meaningVi: 'Hài lòng', exampleJp: '小さいながらも満足できる住まいだ。', exampleVi: 'Tuy nhỏ nhưng là chỗ ở đáng hài lòng.' },
    ],
    grammar: [
      {
        pattern: '〜反面（はんめん）',
        meaningVi: 'Mặt khác / Ngược lại (chỉ hai mặt đối lập của cùng một sự vật)',
        structure: 'V/A(thông thường) · Naな/である · Nである + 反面',
        explanation:
          'Bản chất: So sánh mặt lợi và mặt hại, tích cực và tiêu cực cùng tồn tại trong MỘT đối tượng.',
        examples: [
          { jp: 'ネットショッピングは便利な反面、実物を見られない欠点がある。', vi: 'Mua sắm online tuy tiện nhưng mặt trái là không xem trực tiếp được.' },
          { jp: '自由が増えた反面、責任も重くなった。', vi: 'Tự do tăng lên nhưng mặt khác trách nhiệm cũng nặng hơn.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền mẫu chỉ hai mặt của cùng đối tượng: クレジットカードは現金が不要な（　）、使いすぎる危険もある。',
            options: ['反面', '限り', 'とたん', 'あまり'],
            correctAnswer: '反面',
            explanation: 'Hai mặt đối lập của thẻ tín dụng -> 反面.',
          },
        ],
      },
      {
        pattern: '〜一方で（いっぽうで）',
        meaningVi: 'Một mặt thì X, mặt khác thì Y / Trong khi đó...',
        structure: 'V/A(thông thường) · Naな/である · Nである + 一方で',
        explanation:
          'Bản chất: So sánh hai xu hướng cùng song hành hoặc đối lập giữa hai chủ thể khác nhau (vd: người trẻ vs người già, thành thị vs nông thôn).',
        examples: [
          { jp: '都会ではマンションが増える一方で、田舎では空き家が増えている。', vi: 'Ở thành phố chung cư tăng lên, trong khi ở quê nhà bỏ trống lại nhiều thêm.' },
          { jp: '仕事が忙しい一方で、趣味の時間も大切にしたい。', vi: 'Một mặt công việc bận rộn, mặt khác tôi vẫn muốn trân trọng thời gian sở thích.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn liên từ đối chiếu hai xu hướng: 若者の車離れが進む（　）、自転車の人気が高まっている。',
            options: ['一方で', 'おかげで', 'せいで', '次第'],
            correctAnswer: '一方で',
            explanation: 'Hai xu hướng song hành trái chiều -> 一方で.',
          },
        ],
      },
      {
        pattern: '〜ながら（も）',
        meaningVi: 'Tuy rằng... nhưng vẫn... (sắc thái văn viết)',
        structure: 'Vます(bỏ ます) / Aい / Na / N + ながら(も)',
        explanation:
          'Bản chất: Chú ý: Khác với ながら N4 ("vừa làm A vừa làm B"), ở N2 đi với tính từ/danh từ/động từ trạng thái để biểu thị nhượng bộ (残念ながらも, 小さいながらも).',
        examples: [
          { jp: '狭いながらも、居心地のいい部屋です。', vi: 'Tuy hẹp nhưng là căn phòng rất thoải mái.' },
          { jp: '悪いと知りながらも、つい夜更かしをしてしまう。', vi: 'Tuy biết là không tốt nhưng vẫn cứ thức khuya.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu: 彼女は初心者（　）、とても堂々とスピーチした。',
            options: ['ながらも', '反面', 'どころか', '次第で'],
            correctAnswer: 'ながらも',
            explanation: 'Danh từ 初心者 + ながらも ("tuy là người mới nhưng vẫn...").',
          },
        ],
      },
      {
        pattern: '〜ものの（N2 nâng cao）',
        meaningVi: 'Tuy rằng có sự thật đó nhưng thực tế lại...',
        structure: 'V/A(thông thường) · Naな + ものの',
        explanation:
          'Bản chất: Mở rộng từ N3, dùng nhiều trong báo cáo công việc để ghi nhận nỗ lực đã thực hiện nhưng kết quả chưa đạt.',
        examples: [
          { jp: '新システムを導入したものの、操作に慣れるまで時間がかかった。', vi: 'Tuy đã đưa hệ thống mới vào nhưng mất khá nhiều thời gian mới quen.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền đúng cấu trúc: 計画を立てた（　）、予算が足りずに実現できなかった。',
            options: ['ものの', 'ゆえに', 'につき', 'とたんに'],
            correctAnswer: 'ものの',
            explanation: 'Đã lập kế hoạch nhưng thực tế thiếu ngân sách -> ものの.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N2,
    order: 65,
    slug: 'n2-bai-65-muc-tieu-tieu-chuan-n2',
    title: 'Bài 65 · Căn cứ, Tiêu chuẩn & Đối tượng Tranh luận (N2)',
    summary:
      'Làm chủ bộ ngữ pháp báo chí và quản trị dự án N2: ～をめぐって, ～をもとに, ～に基づいて và ～に応じて.',
    isPro: true,
    objectives: [
      'Diễn đạt chủ đề đang gây tranh cãi/bàn luận bằng ～をめぐって',
      'Phân biệt ～をもとに (lấy cảm hứng/nguyên liệu) và ～に基づいて (căn cứ pháp lý/dữ liệu chuẩn)',
      'Sử dụng ～に応じて diễn tả sự linh hoạt thay đổi theo điều kiện',
    ],
    cultureTip:
      'Trong tin tức Nhật Bản, 「憲法改正をめぐって議論が行われた」(Cuộc tranh luận xoay quanh sửa đổi hiến pháp) là mẫu câu tiêu chuẩn của giới báo chí.',
    dialogue: [
      {
        speaker: 'Director',
        gender: 'male',
        segments: [
          { text: '昨年の' },
          { text: 'データ', reading: 'でーた' },
          { text: 'に基づいて新しいプランを作成しました。' },
        ],
        romaji: 'Sakunen no deeta ni motozuite atarashii puran o sakusei shimashita.',
        meaningVi: 'Chúng tôi đã xây dựng kế hoạch mới dựa trên dữ liệu năm ngoái.',
      },
      {
        speaker: 'Hana',
        gender: 'female',
        segments: [
          { text: '顧客', reading: 'こきゃく' },
          { text: 'のニーズに応じて' },
          { text: '柔軟', reading: 'じゅうなん' },
          { text: 'に提案を変えましょう。' },
        ],
        romaji: 'Kokyaku no niizu ni oujite juunan ni teian o kaemashou.',
        meaningVi: 'Hãy điều chỉnh đề xuất linh hoạt theo từng nhu cầu của khách hàng.',
      },
    ],
    vocabulary: [
      { word: '議論', reading: 'ぎろん', romaji: 'giron', sinoVi: 'NGHỊ LUẬN', meaningVi: 'Thảo luận, tranh luận', exampleJp: 'AI規制をめぐって議論が続く。', exampleVi: 'Cuộc tranh luận xoay quanh kiểm soát AI vẫn tiếp tục.' },
      { word: '実話', reading: 'じつわ', romaji: 'jitsuwa', sinoVi: 'THỰC THOẠI', meaningVi: 'Chuyện có thật', exampleJp: '実話をもとに映画が作られた。', exampleVi: 'Bộ phim được dựng dựa trên câu chuyện có thật.' },
      { word: '事実', reading: 'じじつ', romaji: 'jijitsu', sinoVi: 'SỰ THỰC', meaningVi: 'Sự thật', exampleJp: '事実に基づいて報道する。', exampleVi: 'Đưa tin dựa trên sự thật.' },
      { word: '柔軟', reading: 'じゅうなん', romaji: 'juunan', sinoVi: 'NHU NHUYỄN', meaningVi: 'Linh hoạt, mềm dẻo', exampleJp: '状況に応じて柔軟に対応する。', exampleVi: 'Ứng phó linh hoạt tùy theo tình huống.' },
      { word: '体力', reading: 'たいりょく', romaji: 'tairyoku', sinoVi: 'THỂ LỰC', meaningVi: 'Thể lực', exampleJp: '体力に応じたコースを選ぶ。', exampleVi: 'Chọn lộ trình phù hợp với thể lực.' },
      { word: '規制', reading: 'きせい', romaji: 'kisei', sinoVi: 'QUY CHẾ', meaningVi: 'Quy định, kiểm soát', exampleJp: '環境規制をめぐる対立。', exampleVi: 'Mâu thuẫn xoay quanh quy định môi trường.' },
      { word: '方針', reading: 'ほうしん', romaji: 'houshin', sinoVi: 'PHƯƠNG CHÂM', meaningVi: 'Phương châm, chính sách', exampleJp: '会社の方針に沿って行動する。', exampleVi: 'Hành động theo phương châm công ty.' },
      { word: '基準', reading: 'きじゅん', romaji: 'kijun', sinoVi: 'CƠ CHUẨN', meaningVi: 'Tiêu chuẩn', exampleJp: '厳しい基準に基づいて検査する。', exampleVi: 'Kiểm tra dựa trên tiêu chuẩn nghiêm ngặt.' },
      { word: '成果', reading: 'せいか', romaji: 'seika', sinoVi: 'THÀNH QUẢ', meaningVi: 'Thành quả', exampleJp: '成果に応じてボーナスが決まる。', exampleVi: 'Thưởng quyết định dựa theo thành quả.' },
      { word: '原作', reading: 'げんさく', romaji: 'gensaku', sinoVi: 'NGUYÊN TÁC', meaningVi: 'Nguyên tác (truyện gốc)', exampleJp: '人気漫画をもとにアニメ化された。', exampleVi: 'Được chuyển thể anime dựa trên truyện tranh nổi tiếng.' },
      { word: '調査', reading: 'ちょうさ', romaji: 'chousa', sinoVi: 'ĐIỀU TRA', meaningVi: 'Khảo sát, điều tra', exampleJp: '調査結果に基づいて改善案を出す。', exampleVi: 'Đưa phương án cải thiện dựa trên kết quả khảo sát.' },
      { word: '提案', reading: 'ていあん', romaji: 'teian', sinoVi: 'ĐỀ ÁN', meaningVi: 'Đề xuất', exampleJp: '相手の要望に応じた提案。', exampleVi: 'Đề xuất đáp ứng nguyện vọng đối phương.' },
      { word: '争う', reading: 'あらそう', romaji: 'arasou', sinoVi: 'TRANH', meaningVi: 'Tranh giành, tranh cãi', exampleJp: '遺産をめぐって家族が争っている。', exampleVi: 'Gia đình tranh chấp xoay quanh tài sản thừa kế.' },
      { word: '法律', reading: 'ほうりつ', romaji: 'houritsu', sinoVi: 'PHÁP LUẬT', meaningVi: 'Pháp luật', exampleJp: '法律に基づいた判断を下す。', exampleVi: 'Đưa ra phán quyết dựa trên pháp luật.' },
      { word: 'レベル', reading: 'れべる', romaji: 'reberu', sinoVi: 'CẤP ĐỘ', meaningVi: 'Trình độ, cấp độ', exampleJp: 'レベルに応じたクラスに分かれる。', exampleVi: 'Chia lớp theo từng trình độ.' },
    ],
    grammar: [
      {
        pattern: '〜をめぐって / 〜をめぐる',
        meaningVi: 'Xoay quanh (vấn đề đang có nhiều ý kiến tranh luận)',
        structure: 'N + をめぐって / をめぐるN',
        explanation:
          'Bản chất: Chủ đề ở giữa là tâm điểm gây tranh cãi, đối lập hoặc đàm phán giữa nhiều bên (giá cả, luật lệ, di sản, dự án).',
        examples: [
          { jp: '新しいビルの建設をめぐって、住民と会社が話し合っている。', vi: 'Người dân và công ty đang thương lượng xoay quanh việc xây tòa nhà mới.' },
          { jp: '消費税をめぐる議論が続いている。', vi: 'Cuộc tranh luận xoay quanh thuế tiêu dùng vẫn tiếp diễn.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền đúng ngữ pháp: 再開発計画（　）、賛否両論の意見が出た。',
            options: ['をめぐって', 'にもとづいて', 'に応じて', 'をもとに'],
            correctAnswer: 'をめぐって',
            explanation: 'Có ý kiến tán thành & phản đối (tranh luận xoay quanh) -> をめぐって.',
          },
        ],
      },
      {
        pattern: '〜をもとに（して）',
        meaningVi: 'Dựa trên nguồn nguyên liệu / cảm hứng gốc để sáng tạo',
        structure: 'N + をもとに(して) / をもとにしたN',
        explanation:
          'Bản chất: Phổ biến cho tiểu thuyết, phim ảnh, ý tưởng sáng tạo lấy tư liệu hoặc câu chuyện gốc làm nền tảng.',
        examples: [
          { jp: 'このドラマは実際の事件をもとにして作られた。', vi: 'Bộ phim truyền hình này được làm dựa trên sự kiện có thật.' },
          { jp: 'お客様のアンケートをもとに、商品を改良した。', vi: 'Chúng tôi cải tiến sản phẩm dựa trên phiếu khảo sát khách hàng.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án đúng: 日本の昔話（　）作られたアニメが人気だ。',
            options: ['をもとに', 'をめぐって', 'とたんに', 'なりに'],
            correctAnswer: 'をもとに',
            explanation: 'Dựng phim dựa trên truyện cổ tích -> をもとに.',
          },
        ],
      },
      {
        pattern: '〜に基づいて（もとづいて）',
        meaningVi: 'Dựa theo / Căn cứ trên (luật, dữ liệu, nguyên tắc chuẩn mực)',
        structure: 'N + に基づいて / に基づくN',
        explanation:
          'Bản chất: Trang trọng và chuẩn xác hơn をもとに — dùng cho luật pháp, quy định, kết quả nghiên cứu chính thức.',
        examples: [
          { jp: 'この論文は長年の実験結果に基づいて書かれている。', vi: 'Bài luận này được viết căn cứ trên kết quả thí nghiệm nhiều năm.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Văn phong quy định: 規定（　）厳正に審査いたします。',
            options: ['に基づき', 'をめぐり', 'につけ', 'にあたり'],
            correctAnswer: 'に基づき',
            explanation: 'Dựa trên quy định (quy tắc chuẩn) -> に基づく / に基づき.',
          },
        ],
      },
      {
        pattern: '〜に応じて（おうじて）',
        meaningVi: 'Tùy theo / Tương ứng với (thay đổi linh hoạt theo N)',
        structure: 'N + に応じて / に応じたN',
        explanation:
          'Bản chất: Vế sau tự điều chỉnh tương xứng với yếu tố biến thiên ở vế trước (tuổi, trình độ, ngân sách, mùa).',
        examples: [
          { jp: '季節に応じて、お店のメニューが変わります。', vi: 'Thực đơn quán thay đổi tương ứng theo từng mùa.' },
          { jp: '参加者数に応じた会場を手配する。', vi: 'Sắp xếp hội trường phù hợp theo số lượng người tham dự.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền mẫu phù hợp: 能力や実績（　）給料が決まる制度だ。',
            options: ['に応じて', 'をめぐって', 'をもとに', 'に加えて'],
            correctAnswer: 'に応じて',
            explanation: 'Lương thay đổi tương ứng theo năng lực & thành tích -> に応じて.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N2,
    order: 66,
    slug: 'n2-bai-66-khong-the-va-bat-buoc-n2',
    title: 'Bài 66 · Không thể tránh, Không nỡ & Rất đỗi (N2)',
    summary:
      'Làm chủ 4 cấu trúc tâm lý & logic kinh điển của JLPT N2: ～ざるを得ない, ～わけにはいかない, ～かねない và ～てたまらない.',
    isPro: true,
    objectives: [
      'Phân biệt ～ざるを得ない (bất đắc dĩ phải làm vì không còn cách khác) và ～わけにはいかない (vì đạo lý/hoàn cảnh mà không thể)',
      'Nhận diện cảnh báo nguy cơ xấu trong ～かねない ("e rằng có thể gây ra...")',
      'Bộc lộ cảm xúc dâng trào bằng ～てたまらない',
    ],
    cultureTip:
      'Mẫu 「〜かねない」 cực kỳ hay xuất hiện trong đề Đọc hiểu N2 khi tác giả cảnh báo hệ quả tiêu cực nếu cứ tiếp diễn hiện trạng.',
    dialogue: [
      {
        speaker: 'Bác sĩ',
        gender: 'male',
        segments: [
          { text: 'このまま無理を続けると、体調を' },
          { text: '崩', reading: 'くず' },
          { text: 'しかねませんよ。' },
        ],
        romaji: 'Kono mama muri o tsuzukeru to, taichou o kuzushikanemasen yo.',
        meaningVi: 'Nếu cứ làm quá sức thế này thì e rằng sẽ đổ bệnh đấy nhé.',
      },
      {
        speaker: 'Tuan',
        gender: 'male',
        segments: [
          { text: 'でも、大きな' },
          { text: '案件', reading: 'あんけん' },
          { text: 'なので途中でやめるわけにはいかないんです。' },
        ],
        romaji: 'Demo, ookina anken na node tochuu de yameru wake ni wa ikanai n desu.',
        meaningVi: 'Nhưng vì là dự án lớn nên tôi không thể nào bỏ dở giữa chừng được.',
      },
    ],
    vocabulary: [
      { word: '延期', reading: 'えんき', romaji: 'enki', sinoVi: 'DIÊN KỲ', meaningVi: 'Hoãn lại', exampleJp: '予算不足で計画を延期せざるを得ない。', exampleVi: 'Do thiếu ngân sách nên đành phải hoãn kế hoạch.' },
      { word: '責任', reading: 'せきにん', romaji: 'sekinin', sinoVi: 'TRÁCH NHIỆM', meaningVi: 'Trách nhiệm', exampleJp: '自分の責任を放棄するわけにはいかない。', exampleVi: 'Không thể rũ bỏ trách nhiệm của bản thân.' },
      { word: '事故', reading: 'じこ', romaji: 'jiko', sinoVi: 'SỰ CỐ', meaningVi: 'Tai nạn, sự cố', exampleJp: '不注意が大事故を招きかねない。', exampleVi: 'Bất cẩn có thể gây ra tai nạn lớn.' },
      { word: '故郷', reading: 'こきょう', romaji: 'kokyou', sinoVi: 'CỐ HƯƠNG', meaningVi: 'Quê hương', exampleJp: '故郷の家族に会いたくてたまらない。', exampleVi: 'Nhớ và muốn gặp gia đình ở quê vô cùng.' },
      { word: '断念', reading: 'だんねん', romaji: 'dannen', sinoVi: 'ĐOẠN NIỆM', meaningVi: 'Từ bỏ ý định', exampleJp: '怪我のため出場を断念せざるを得なかった。', exampleVi: 'Vì chấn thương nên đành phải bỏ cuộc thi đấu.' },
      { word: '誤解', reading: 'ごかい', romaji: 'gokai', sinoVi: 'NGỘ GIẢI', meaningVi: 'Hiểu nhầm', exampleJp: 'その言い方では誤解を与えかねない。', exampleVi: 'Cách nói đó dễ gây hiểu nhầm đấy.' },
      { word: '約束', reading: 'やくそく', romaji: 'yakusoku', sinoVi: 'ƯỚC THÚC', meaningVi: 'Lời hứa', exampleJp: '約束したからには行かないわけにはいかない。', exampleVi: 'Đã hứa rồi nên không thể không đi.' },
      { word: '悔しい', reading: 'くやしい', romaji: 'kuyashii', sinoVi: 'HỐI', meaningVi: 'Tức tưởi, ấm ức', exampleJp: 'あと一点で落ちて悔しくてたまらない。', exampleVi: 'Thiếu 1 điểm nữa là đỗ nên tiếc nuối vô cùng.' },
      { word: '解散', reading: 'かいさん', romaji: 'kaisan', sinoVi: 'GIẢI TÁN', meaningVi: 'Giải tán', exampleJp: '資金難でチームを解散せざるを得ない。', exampleVi: 'Thiếu vốn nên đành phải giải tán đội.' },
      { word: '信用', reading: 'しんよう', romaji: 'shinyou', sinoVi: 'TÍN DỤNG', meaningVi: 'Sự tín nhiệm', exampleJp: '遅刻を繰り返すと信用を失いかねない。', exampleVi: 'Đi muộn liên tục có nguy cơ mất uy tín.' },
      { word: '体調', reading: 'たいちょう', romaji: 'taichou', sinoVi: 'THỂ ĐIỀU', meaningVi: 'Tình trạng sức khỏe', exampleJp: '体調が悪くても休むわけにはいかない。', exampleVi: 'Dù người mệt cũng không thể nghỉ được.' },
      { word: '我慢', reading: 'がまん', romaji: 'gaman', sinoVi: 'NGÃ MẠN', meaningVi: 'Chịu đựng', exampleJp: 'かゆくてたまらないが我慢している。', exampleVi: 'Ngứa không chịu nổi nhưng vẫn cố nhịn.' },
      { word: '中止', reading: 'ちゅうし', romaji: 'chuushi', sinoVi: 'TRUNG CHỈ', meaningVi: 'Đình chỉ, hủy', exampleJp: '安全のためイベントを中止せざるを得なかった。', exampleVi: 'Vì an toàn nên bắt buộc phải hủy sự kiện.' },
      { word: '秘密', reading: 'ひみつ', romaji: 'himitsu', sinoVi: 'BÍ MẬT', meaningVi: 'Bí mật', exampleJp: '秘密を守る約束なので話すわけにはいかない。', exampleVi: 'Đã hứa giữ bí mật nên không thể nói ra.' },
      { word: '招く', reading: 'まねく', romaji: 'maneku', sinoVi: 'CHIÊU', meaningVi: 'Gây ra / Mời tới', exampleJp: '無理な運転は危険を招きかねない。', exampleVi: 'Lái xe ẩu rất dễ gây nguy hiểm.' },
    ],
    grammar: [
      {
        pattern: '〜ざるを得ない',
        meaningVi: 'Đành phải / Bắt buộc phải làm V (dù không muốn)',
        structure: 'Vない(bỏ ない) + ざるを得ない | Lưu ý: する -> せざるを得ない',
        explanation:
          'Bản chất: Dù trong lòng không mong muốn nhưng vì hoàn cảnh bắt buộc nên không còn lựa chọn nào khác.\nCảnh giác N2: する chia thành せざるを得ない (KHÔNG dùng しざる!).',
        examples: [
          { jp: '台風が近づいているため、旅行は諦めざるを得ない。', vi: 'Vì bão đang tới gần nên đành phải từ bỏ chuyến du lịch.' },
          { jp: '赤字が続くので、店を閉めざるを得なくなった。', vi: 'Vì lỗ kéo dài nên đành phải đóng cửa tiệm.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chia đúng động từ する với ～ざるを得ない: 計画を（　）。',
            options: ['変更せざるを得ない', '変更しざるを得ない', '変更するざるを得ない', '変更したざるを得ない'],
            correctAnswer: '変更せざるを得ない',
            explanation: 'Động từ nhóm 3 する bắt buộc biến thành せ trước ざるを得ない.',
          },
        ],
      },
      {
        pattern: '〜わけにはいかない / 〜ないわけにはいかない',
        meaningVi: 'Không thể nào làm V (vì đạo lý/trách nhiệm) / Không thể không làm V',
        structure: 'Vる / Vない + わけにはいかない',
        explanation:
          'Bản chất: Hoàn toàn có khả năng làm về mặt vật lý, nhưng vì quy tắc xã hội, lời hứa hay tâm lý mà "không thể làm".\nĐặc biệt: Vない + わけにはいかない nghĩa là "bắt buộc phải làm".',
        examples: [
          { jp: '明日は大事な試験があるので、今日は遊ぶわけにはいかない。', vi: 'Ngày mai có kỳ thi quan trọng nên hôm nay không thể đi chơi được.' },
          { jp: '上司に頼まれたからには、引き受けないわけにはいかない。', vi: 'Đã được sếp nhờ nên không thể từ chối không nhận được.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án chuẩn đạo lý/nghĩa vụ: 同僚の結婚式に、忙しいからといって（　）。',
            options: ['欠席するわけにはいかない', '欠席しかねない', '欠席してたまらない', '欠席せざるを得ない'],
            correctAnswer: '欠席するわけにはいかない',
            explanation: 'Không thể vắng mặt ở đám cưới đồng nghiệp vì phép lịch sự -> わけにはいかない.',
          },
        ],
      },
      {
        pattern: '〜かねない',
        meaningVi: 'E rằng có thể / Có nguy cơ xảy ra (kết quả xấu)',
        structure: 'Vます(bỏ ます) + かねない',
        explanation:
          'Bản chất: Cảnh báo khả năng một hậu quả tiêu cực rất dễ phát sinh nếu giữ nguyên tình hình hiện tại.\nĐừng nhầm với ～かねる (khó lòng mà làm / từ chối khéo).',
        examples: [
          { jp: 'そんなにスピードを出すと、事故を起こしかねないよ。', vi: 'Phóng nhanh như thế rất dễ gây tai nạn đấy.' },
          { jp: '一言のミスで大きなトラブルになりかねない。', vi: 'Chỉ một lời nói sai cũng có nguy cơ thành rắc rối lớn.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Cảnh báo nguy cơ xấu: 睡眠不足のまま運転すると、大事故を（　）。',
            options: ['引き起こしかねない', '引き起こしかねる', '引き起こしてたまらない', '引き起こさざるを得ない'],
            correctAnswer: '引き起こしかねない',
            explanation: 'Nguy cơ xấu có thể xảy ra -> Vます + かねない.',
          },
        ],
      },
      {
        pattern: '〜てたまらない / 〜てしょうがない',
        meaningVi: 'Rất đỗi... / Không kìm nổi cảm giác...',
        structure: 'Vて / Aくて / Naで + たまらない',
        explanation:
          'Bản chất: Diễn tả cảm giác tự nhiên hoặc tâm lý mãnh liệt dâng trào không ngăn được (nhớ, nóng ruột, đau, thèm). Dùng chủ yếu cho ngôi thứ 1.',
        examples: [
          { jp: '新しいゲームが欲しくてたまらない。', vi: 'Thèm muốn có trò chơi mới không chịu nổi.' },
          { jp: '合格発表の結果が気になってたまらない。', vi: 'Sốt ruột kết quả đỗ trượt vô cùng.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu: 久しぶりに国へ帰れるので、（　）。',
            options: ['うれしくてたまらない', 'うれしいかねない', 'うれしざるを得ない', 'うれしいわけにはいかない'],
            correctAnswer: 'うれしくてたまらない',
            explanation: 'Cảm xúc vui dâng trào -> Aくてたまらない.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N2,
    order: 67,
    slug: 'n2-bai-67-pham-vi-ngoai-le-n2',
    title: 'Bài 67 · Liệt kê Tiêu biểu & Phủ trùm Không ngoại lệ (N2)',
    summary:
      'Làm chủ cấu trúc liệt kê và bao trùm danh từ: ～をはじめ (tiêu biểu là), ～を問わず, ～にかかわらず và ～に限らず.',
    isPro: true,
    objectives: [
      'Dùng chính xác ～をはじめ（として） khi giới thiệu đại diện tiêu biểu rồi mở rộng ra cả nhóm',
      'Phân biệt ～を問わず (tính chất chung: nam nữ, tuổi tác, quốc tịch) và ～にかかわらず (bất kể cặp đối lập)',
      'Nắm 15 từ vựng xã hội học, truyền thông và tuyển dụng N2',
    ],
    cultureTip:
      'Trong tin tuyển dụng tại Nhật Bản, cụm 「年齢・性別を問わず」(Không phân biệt tuổi tác, giới tính) xuất hiện cực kỳ phổ biến.',
    dialogue: [
      {
        speaker: 'HR',
        gender: 'female',
        segments: [
          { text: '当社では' },
          { text: '国籍', reading: 'こくせき' },
          { text: 'を問わず、' },
          { text: '意欲', reading: 'いよく' },
          { text: 'のある方を歓迎しています。' },
        ],
        romaji: 'Tousha de wa kokuseki o towazu, iyoku no aru kata o kangei shite imasu.',
        meaningVi: 'Công ty chúng tôi chào đón ứng viên có nhiệt huyết bất kể quốc tịch.',
      },
    ],
    vocabulary: [
      { word: '国籍', reading: 'こくせき', romaji: 'kokuseki', sinoVi: 'QUỐC TỊCH', meaningVi: 'Quốc tịch', exampleJp: '国籍を問わず応募可能です。', exampleVi: 'Có thể ứng tuyển bất kể quốc tịch.' },
      { word: '性別', reading: 'せいべつ', romaji: 'seibetsu', sinoVi: 'TÍNH BIỆT', meaningVi: 'Giới tính', exampleJp: '年齢や性別を問わない職場。', exampleVi: 'Nơi làm việc không phân biệt tuổi tác hay giới tính.' },
      { word: '経験', reading: 'けいけん', romaji: 'keiken', sinoVi: 'KINH NGHIỆM', meaningVi: 'Kinh nghiệm', exampleJp: '経験の有無にかかわらず採用する。', exampleVi: 'Tuyển dụng bất kể có kinh nghiệm hay không.' },
      { word: '天候', reading: 'てんこう', romaji: 'tenkou', sinoVi: 'THIÊN HẬU', meaningVi: 'Thời tiết', exampleJp: '天候にかかわらず試合は行われる。', exampleVi: 'Trận đấu vẫn diễn ra bất kể thời tiết.' },
      { word: '代表', reading: 'だいひょう', romaji: 'daihyou', sinoVi: 'ĐẠI BIỂU', meaningVi: 'Đại diện', exampleJp: '社長をはじめ社員全員が参加した。', exampleVi: 'Từ giám đốc đến toàn thể nhân viên đều tham gia.' },
      { word: '幅広い', reading: 'はばひろい', romaji: 'habahiroi', sinoVi: 'PHÚC KHOAN', meaningVi: 'Rộng rãi, đa dạng', exampleJp: '子どもに限らず幅広い層に人気だ。', exampleVi: 'Được ưa chuộng không chỉ trẻ em mà mọi lứa tuổi.' },
      { word: '歓迎', reading: 'かんげい', romaji: 'kangei', sinoVi: 'HOAN NGHÊNH', meaningVi: 'Chào đón', exampleJp: '初心者も経験者も歓迎します。', exampleVi: 'Chào đón cả người mới lẫn người có kinh nghiệm.' },
      { word: '首都圏', reading: 'しゅとけん', romaji: 'shutoken', sinoVi: 'THỦ ĐÔ KHUYÊN', meaningVi: 'Vùng thủ đô', exampleJp: '東京をはじめ首都圏各地でイベントがある。', exampleVi: 'Sự kiện diễn ra từ Tokyo đến khắp vùng thủ đô.' },
      { word: '世代', reading: 'せだい', romaji: 'sedai', sinoVi: 'THẾ ĐẠI', meaningVi: 'Thế hệ', exampleJp: '世代を問わず愛される作品。', exampleVi: 'Tác phẩm được yêu mến qua mọi thế hệ.' },
      { word: '有無', reading: 'うむ', romaji: 'umu', sinoVi: 'HỮU VÔ', meaningVi: 'Có hay không', exampleJp: '経験の有無にかかわらず挑戦したい。', exampleVi: 'Muốn thử sức bất kể có kinh nghiệm hay không.' },
      { word: '出身', reading: 'しゅっしん', romaji: 'shusshin', sinoVi: 'XUẤT THÂN', meaningVi: 'Xuất thân, quê quán', exampleJp: '出身地を問わず仲良くしている。', exampleVi: 'Chơi thân với nhau không phân biệt quê quán.' },
      { word: '昼夜', reading: 'ちゅうや', romaji: 'chuuya', sinoVi: 'TRÚ DẠ', meaningVi: 'Ngày đêm', exampleJp: 'コンビニは昼夜を問わず営業している。', exampleVi: 'Cửa hàng tiện lợi hoạt động bất kể ngày đêm.' },
      { word: '国内', reading: 'こくない', romaji: 'kokunai', sinoVi: 'QUỐC NỘI', meaningVi: 'Trong nước', exampleJp: '国内に限らず海外からも注目されている。', exampleVi: 'Không chỉ trong nước mà cả nước ngoài cũng chú ý.' },
      { word: '対象', reading: 'たいしょう', romaji: 'taishou', sinoVi: 'ĐỐI TƯỢNG', meaningVi: 'Đối tượng', exampleJp: '学生だけでなく社会人も対象です。', exampleVi: 'Đối tượng không chỉ sinh viên mà cả người đi làm.' },
      { word: '評価', reading: 'ひょうか', romaji: 'hyouka', sinoVi: 'BÌNH GIÁ', meaningVi: 'Đánh giá', exampleJp: '結果にかかわらず努力を評価する。', exampleVi: 'Đánh giá nỗ lực bất kể kết quả.' },
    ],
    grammar: [
      {
        pattern: '〜をはじめ（として）',
        meaningVi: 'Đầu tiên/Tiêu biểu là N1, rồi còn nhiều N khác nữa...',
        structure: 'N + をはじめ(として)',
        explanation:
          'Bản chất: Đưa ra ví dụ nổi bật nhất, tiêu biểu nhất của một tập hợp, sau đó liệt kê thêm nhiều thành phần khác cùng loại.',
        examples: [
          { jp: '京都をはじめ、関西には歴史あるお寺が多い。', vi: 'Tiêu biểu là Kyoto và nhiều nơi ở Kansai có rất nhiều chùa cổ.' },
          { jp: '富士山をはじめとして、日本には美しい山が多い。', vi: 'Đứng đầu là núi Phú Sĩ, Nhật Bản có nhiều ngọn núi đẹp.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án đúng: ピアノ（　）、さまざまな楽器が弾ける。',
            options: ['をはじめ', 'を問わず', 'にかかわらず', 'に限らず'],
            correctAnswer: 'をはじめ',
            explanation: 'Tiêu biểu là piano, ngoài ra còn chơi được nhiều nhạc cụ khác -> をはじめ.',
          },
        ],
      },
      {
        pattern: '〜を問わず',
        meaningVi: 'Không phân biệt / Bất kể (đặc tính: tuổi, giới tính, thời gian)',
        structure: 'N + を問わず',
        explanation:
          'Bản chất: Không đặt điều kiện hạn chế đối với phạm trù danh từ đứng trước (như 年齢, 国籍, 男女, 昼夜, 経験).',
        examples: [
          { jp: 'この公園は昼夜を問わず多くの人が散歩している。', vi: 'Công viên này bất kể ngày đêm đều có nhiều người đi dạo.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Tuyển dụng N2: 年齢・学歴（　）、やる気のある方を募集します。',
            options: ['を問わず', 'をはじめ', 'をもとに', 'をめぐって'],
            correctAnswer: 'を問わず',
            explanation: 'Cụm danh từ phạm trù không phân biệt -> を問わず.',
          },
        ],
      },
      {
        pattern: '〜にかかわらず / 〜にもかかわらず',
        meaningVi: 'Bất kể (hai mặt đối lập A hay không A) — không phụ thuộc điều kiện',
        structure: 'N / Vる・Vない / Aい・くない + にかかわらず',
        explanation:
          'Bản chất: Phân biệt cực quan trọng: N + にかかわらず = Bất kể (có hay không, thích hay ghét đều làm); còn にもかかわらず = Mặc dù (ngược kỳ vọng).',
        examples: [
          { jp: '出席するかどうかに関わらず、連絡してください。', vi: 'Bất kể có tham dự hay không, xin hãy liên lạc.' },
          { jp: '天候にかかわらず、運動会は予定どおり実施します。', vi: 'Bất kể thời tiết thế nào, đại hội thể thao vẫn tiến hành theo kế hoạch.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền cặp đối lập: 結果の良し悪し（　）、全力を尽くしたことが大事だ。',
            options: ['にかかわらず', 'にもかかわらず', 'をはじめ', 'に限らず'],
            correctAnswer: 'にかかわらず',
            explanation: 'Hai mặt đối lập (tốt hay xấu đều không ảnh hưởng) -> にかかわらず.',
          },
        ],
      },
      {
        pattern: '〜に限らず（にかぎらず）',
        meaningVi: 'Không chỉ giới hạn ở N mà còn phạm vi rộng hơn nhiều',
        structure: 'N + に限らず',
        explanation:
          'Bản chất: Giống だけでなく nhưng nhấn mạnh phạm vi bao phủ từ phạm vi hẹp mở rộng ra toàn bộ (quốc gia, lứa tuổi, giới).',
        examples: [
          { jp: 'この漫画は子どもに限らず、大人にも読まれている。', vi: 'Bộ truyện này không chỉ trẻ em mà cả người lớn cũng đọc.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu: 東京（　）、全国各地で同じサービスが受けられる。',
            options: ['に限らず', 'を問わず', 'をもとに', 'にしたがって'],
            correctAnswer: 'に限らず',
            explanation: 'Không chỉ giới hạn ở Tokyo mà khắp cả nước -> に限らず.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N2,
    order: 68,
    slug: 'n2-bai-68-xu-huong-du-doan-n2',
    title: 'Bài 68 · Nguy cơ, Khẳng định & Suy đoán Văn viết (N2)',
    summary:
      'Làm chủ dự báo rủi ro và khẳng định mức độ cao của JLPT N2: ～恐れがある, ～に違いない, ～に相違ない và ～まい.',
    isPro: true,
    objectives: [
      'Dùng chuẩn ～恐れがある trong tin tức cảnh báo thiên tai/rủi ro',
      'Phân biệt ～に違いない (chắc chắn dựa trên trực giác/kinh nghiệm) và ～に相違ない (trang trọng)',
      'Hiểu ý chí phủ định/dự đoán phủ định trong văn viết bằng ～まい',
    ],
    cultureTip:
      'Khi có bão, bản tin Nhật luôn phát câu 「土砂災害の恐れがあります」(Có nguy cơ sạt lở đất). Nhớ cụm này cực kỳ hữu ích khi sống ở Nhật!',
    dialogue: [
      {
        speaker: 'Phóng viên',
        gender: 'female',
        segments: [
          { text: '台風の影響で、川が' },
          { text: '氾濫', reading: 'はんらん' },
          { text: 'する恐れがあります。' },
        ],
        romaji: 'Taifuu no eikyou de, kawa ga hanran suru osore ga arimasu.',
        meaningVi: 'Do ảnh hưởng của bão, sông có nguy cơ tràn bờ.',
      },
      {
        speaker: 'Sato',
        gender: 'male',
        segments: [
          { text: '早めに' },
          { text: '避難', reading: 'ひなん' },
          { text: 'したほうがよさそうだ。大変なことになるに違いない。' },
        ],
        romaji: 'Hayame ni hinan shita hou ga yosasou da. Taihen na koto ni naru ni chigainai.',
        meaningVi: 'Nên đi sơ tán sớm thôi. Chắc chắn sẽ có chuyện lớn xảy ra mất.',
      },
    ],
    vocabulary: [
      { word: '恐れ', reading: 'おそれ', romaji: 'osore', sinoVi: 'KHỦNG', meaningVi: 'Nguy cơ, nỗi lo', exampleJp: '津波が到達する恐れがある。', exampleVi: 'Có nguy cơ sóng thần ập tới.' },
      { word: '災害', reading: 'さいがい', romaji: 'saigai', sinoVi: 'TAI HẠI', meaningVi: 'Thiên tai, thảm họa', exampleJp: '自然災害に備える。', exampleVi: 'Chuẩn bị ứng phó thiên tai.' },
      { word: '避難', reading: 'ひなん', romaji: 'hinan', sinoVi: 'TỊ NẠN', meaningVi: 'Sơ tán, lánh nạn', exampleJp: '安全な場所へ避難してください。', exampleVi: 'Hãy sơ tán tới nơi an toàn.' },
      { word: '犯人', reading: 'はんにん', romaji: 'hannin', sinoVi: 'PHẠM NHÂN', meaningVi: 'Thủ phạm', exampleJp: '犯人はこの中にいるに違いない。', exampleVi: 'Chắc chắn thủ phạm đang ở trong số này.' },
      { word: '絶滅', reading: 'ぜつめつ', romaji: 'zetsumetsu', sinoVi: 'TUYỆT DIỆT', meaningVi: 'Tuyệt chủng', exampleJp: 'このままでは絶滅する恐れがある。', exampleVi: 'Cứ thế này có nguy cơ tuyệt chủng.' },
      { word: '二度と', reading: 'にどと', romaji: 'nido to', sinoVi: 'NHỊ ĐỘ', meaningVi: 'Không bao giờ lặp lại lần 2', exampleJp: '二度と同じ失敗はするまいと決めた。', exampleVi: 'Tôi quyết sẽ không bao giờ mắc lại sai lầm đó nữa.' },
      { word: '油断', reading: 'ゆだん', romaji: 'yudan', sinoVi: 'DU ĐOẠN', meaningVi: 'Chủ quan, lơ là', exampleJp: '油断すれば負ける恐れがある。', exampleVi: 'Nếu chủ quan có nguy cơ thua.' },
      { word: '倒産', reading: 'とうさん', romaji: 'tousan', sinoVi: 'ĐẢO SẢN', meaningVi: 'Phá sản', exampleJp: '経営悪化で倒産しかねない。', exampleVi: 'Kinh doanh sa sút có thể dẫn tới phá sản.' },
      { word: '根拠', reading: 'こんきょ', romaji: 'konkyo', sinoVi: 'CĂN CỨ', meaningVi: 'Căn cứ', exampleJp: '確かな根拠に基づいて断言する。', exampleVi: 'Khẳng định dựa trên căn cứ xác thực.' },
      { word: '混乱', reading: 'こんらん', romaji: 'konran', sinoVi: 'HỖN LOẠN', meaningVi: 'Hỗn loạn', exampleJp: '大きな混乱を招く恐れがある。', exampleVi: 'Có nguy cơ gây hỗn loạn lớn.' },
      { word: '警戒', reading: 'けいかい', romaji: 'keikai', sinoVi: 'CẢNH GIỚI', meaningVi: 'Cảnh giác, đề phòng', exampleJp: '強い風への警戒が必要だ。', exampleVi: 'Cần cảnh giác trước gió mạnh.' },
      { word: '決意', reading: 'けつい', romaji: 'ketsui', sinoVi: 'QUYẾT Ý', meaningVi: 'Quyết tâm', exampleJp: 'もう迷うまいと決意した。', exampleVi: 'Tôi quyết tâm sẽ không do dự nữa.' },
      { word: '推測', reading: 'すいそく', romaji: 'suisoku', sinoVi: 'SUY TRẮC', meaningVi: 'Suy đoán', exampleJp: '現場の様子から推測すると間違いない。', exampleVi: 'Suy đoán từ hiện trường thì chắc chắn đúng.' },
      { word: '危機', reading: 'きき', romaji: 'kiki', sinoVi: 'NGUY CƠ', meaningVi: 'Khủng hoảng, nguy cơ', exampleJp: '経済危機に陥る恐れがある。', exampleVi: 'Có nguy cơ rơi vào khủng hoảng kinh tế.' },
      { word: '確実', reading: 'かくじつ', romaji: 'kakujitsu', sinoVi: 'XÁC THỰC', meaningVi: 'Chắc chắn', exampleJp: '合格は確実に相違ない。', exampleVi: 'Chắc chắn không sai chuyện thi đỗ.' },
    ],
    grammar: [
      {
        pattern: '〜恐れがある（おそれがある）',
        meaningVi: 'Có nguy cơ / E rằng sẽ xảy ra sự cố xấu',
        structure: 'Vる / Nの + 恐れがある',
        explanation:
          'Bản chất: Thuật ngữ chuẩn mực trong tin tức, thời tiết, y tế, cảnh báo pháp lý khi nhắc tới rủi ro nghiêm trọng.',
        examples: [
          { jp: '個人情報が流出する恐れがある。', vi: 'Có nguy cơ rò rỉ thông tin cá nhân.' },
          { jp: '大雪のため、電車が遅れる恐れがあります。', vi: 'Do tuyết lớn, tàu có khả năng sẽ bị trễ.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Cảnh báo y tế: 薬を飲みすぎると副作用が出る（　）。',
            options: ['恐れがある', 'べきがある', 'わけがある', 'つもりだ'],
            correctAnswer: '恐れがある',
            explanation: 'Nguy cơ tác dụng phụ xấu -> 恐れがある.',
          },
        ],
      },
      {
        pattern: '〜に違いない（にちがいない）',
        meaningVi: 'Chắc chắn là... (niềm tin mạnh mẽ của người nói)',
        structure: 'V/A(thông thường) · Na · N + に違いない',
        explanation:
          'Bản chất: Người nói tin tưởng gần như 100% rằng điều đó đúng dựa vào phán đoán của bản thân (so sánh: はずだ dựa nhiều vào logic lịch trình khách quan hơn).',
        examples: [
          { jp: 'こんなに練習したんだから、明日は勝つに違いない。', vi: 'Đã luyện tập kỹ thế này, ngày mai chắc chắn thắng!' },
          { jp: '傘を持っていったところを見ると、雨を知っていたに違いない。', vi: 'Thấy mang theo ô thì chắc chắn là biết trời sắp mưa rồi.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án phù hợp: 部屋の電気がついているから、誰かいる（　）。',
            options: ['に違いない', '恐れがある', 'まい', 'わけがない'],
            correctAnswer: 'に違いない',
            explanation: 'Đèn sáng -> suy đoán chắc chắn có ai đó bên trong -> に違いない.',
          },
        ],
      },
      {
        pattern: '〜に相違ない（にそういない）',
        meaningVi: 'Chắc chắn không sai lệch là... (văn phong trang trọng, lập luận)',
        structure: 'Thể thông thường + に相違ない',
        explanation:
          'Bản chất: Phiên bản văn viết trang trọng của に違いない, thường gặp trong báo cáo điều tra, tiểu thuyết trinh thám hoặc bài luận.',
        examples: [
          { jp: 'このデータに誤りがあるに相違ない。', vi: 'Chắc chắn trong dữ liệu này có sai sót.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu lập luận: この計画は成功する（　）。',
            options: ['に相違ない', 'まいがない', '恐れがない', 'わけにはいかない'],
            correctAnswer: 'に相違ない',
            explanation: 'Khẳng định chắc chắn trang trọng -> に相違ない.',
          },
        ],
      },
      {
        pattern: '〜まい',
        meaningVi: 'Chắc sẽ không... / Quyết tâm sẽ không làm V nữa (văn viết)',
        structure: 'Vる(nhóm 1 & 2: Vる/nhóm 2 Vない) + まい | する -> すまい・するまい',
        explanation:
          'Bản chất: Kết hợp hai nghĩa: (1) Dự đoán phủ định "Chắc sẽ không..."; (2) Ý chí mạnh mẽ "Tôi quyết sẽ không bao giờ... nữa".',
        examples: [
          { jp: 'あんなひどい店には二度と行くまい。', vi: 'Tôi thề sẽ không bao giờ đến quán tệ như thế lần thứ hai.' },
          { jp: '彼がその秘密を知っているはずはあるまい。', vi: 'Chắc không đời nào cậu ấy biết bí mật đó đâu.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn câu diễn tả ý chí phủ định: もう二度とこんな失敗は（　）。',
            options: ['するまい', 'するに違いない', 'する恐れがある', 'せざるを得ない'],
            correctAnswer: 'するまい',
            explanation: 'Quyết tâm không lặp lại sai lầm -> するまい.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N2,
    order: 69,
    slug: 'n2-bai-69-nhan-manh-lap-luan-n2',
    title: 'Bài 69 · Nhấn mạnh Tuyệt đối & So sánh Cực điểm (N2)',
    summary:
      'Làm chủ cấu trúc nhấn mạnh cao cấp trong đọc hiểu N2: ～にほかならない, ～どころではない, ～ばかりか và ～はおろか.',
    isPro: true,
    objectives: [
      'Khẳng định nguyên nhân duy nhất không thể khác bằng ～にほかならない',
      'Diễn đạt trạng thái bận rộn/cấp bách quá mức đến mức không thể làm X bằng ～どころではない',
      'Dùng cặp tăng tiến mạnh mẽ ～ばかりか và phủ định leo thang ～はおろか',
    ],
    cultureTip:
      'Khi đọc các bài văn nghị luận về công việc tại Nhật, cấu trúc 「〜にほかならない」 ("Chính là..., không thể khác được") thường đánh dấu câu chủ đề (topic sentence) cần gạch chân ngay!',
    dialogue: [
      {
        speaker: 'Minh Anh',
        gender: 'female',
        segments: [
          { text: '今は' },
          { text: '忙', reading: 'いそが' },
          { text: 'しくて、旅行どころではありません。' },
        ],
        romaji: 'Ima wa isogashikute, ryokou dokoro de wa arimasen.',
        meaningVi: 'Bây giờ tôi bận rộn đến nỗi chẳng còn tâm trí đâu mà đi du lịch nữa.',
      },
      {
        speaker: 'Riku',
        gender: 'male',
        segments: [
          { text: 'チームが勝てたのは、毎日の' },
          { text: '地道', reading: 'じみち' },
          { text: 'な努力の結果にほかなりません。' },
        ],
        romaji: 'Chiimu ga kateta no wa, mainichi no jimichi na doryoku no kekka ni hoka narimasen.',
        meaningVi: 'Đội thắng được không ngoài gì khác chính là kết quả của sự nỗ lực bền bỉ mỗi ngày.',
      },
    ],
    vocabulary: [
      { word: '地道', reading: 'じみち', romaji: 'jimichi', sinoVi: 'ĐỊA ĐẠO', meaningVi: 'Kiên trì, từng bước vững chắc', exampleJp: '地道な努力の成果にほかならない。', exampleVi: 'Không gì khác chính là thành quả nỗ lực bền bỉ.' },
      { word: '集中', reading: 'しゅうちゅう', romaji: 'shuuchuu', sinoVi: 'TẬP TRUNG', meaningVi: 'Tập trung', exampleJp: 'うるさくて勉強どころではない。', exampleVi: 'Ồn ào đến mức chẳng thể học hành gì được.' },
      { word: '借金', reading: 'しゃっきん', romaji: 'shakkin', sinoVi: 'TÁ KIM', meaningVi: 'Nợ nần', exampleJp: '貯金はおろか、借金が増えている。', exampleVi: 'Đừng nói tiết kiệm, nợ nần còn tăng thêm.' },
      { word: '流行', reading: 'りゅうこう', romaji: 'ryuukou', sinoVi: 'LƯU HÀNH', meaningVi: 'Thịnh hành, xu hướng', exampleJp: '日本ばかりか世界中で流行している。', exampleVi: 'Không chỉ ở Nhật mà thịnh hành khắp thế giới.' },
      { word: '本質', reading: 'ほんしつ', romaji: 'honshitsu', sinoVi: 'BẢN CHẤT', meaningVi: 'Bản chất', exampleJp: '問題の本質は通信不足にほかならない。', exampleVi: 'Bản chất vấn đề không ngoài sự thiếu giao tiếp.' },
      { word: '余裕', reading: 'よゆう', romaji: 'yoyuu', sinoVi: 'DƯ DỤ', meaningVi: 'Sự dư dả, rảnh rang', exampleJp: 'お金の余裕どころではない。', exampleVi: 'Chẳng có dư dả tiền bạc gì đâu.' },
      { word: '被害', reading: 'ひがい', romaji: 'higai', sinoVi: 'BỊ HẠI', meaningVi: 'Thiệt hại', exampleJp: '家ばかりか車まで流された。', exampleVi: 'Không chỉ nhà mà cả xe cũng bị cuốn trôi.' },
      { word: '漢字', reading: 'かんじ', romaji: 'kanji', sinoVi: 'HÁN TỰ', meaningVi: 'Chữ Hán', exampleJp: '漢字はおろか平仮名も書けない。', exampleVi: 'Đừng nói Kanji, ngay cả Hiragana cũng không viết nổi.' },
      { word: '証拠', reading: 'しょうこ', romaji: 'shouko', sinoVi: 'CHỨNG CỨ', meaningVi: 'Bằng chứng', exampleJp: 'これこそ信頼の証にほかならない。', exampleVi: 'Đây chính là minh chứng của sự tin tưởng.' },
      { word: '締め切り', reading: 'しめきり', romaji: 'shimekiri', sinoVi: 'ĐẾ THIẾT', meaningVi: 'Hạn chót', exampleJp: '締め切り直前で昼ご飯どころではない。', exampleVi: 'Sát hạn chót rồi chẳng còn tâm trí ăn trưa nữa.' },
      { word: '絶賛', reading: 'ぜっさん', romaji: 'zessan', sinoVi: 'TUYỆT TÁN', meaningVi: 'Ca ngợi hết lời', exampleJp: '国内ばかりか海外でも絶賛された。', exampleVi: 'Không chỉ trong nước mà ở nước ngoài cũng được khen ngợi.' },
      { word: '睡眠', reading: 'すいみん', romaji: 'suimin', sinoVi: 'THỤY MIÊN', meaningVi: 'Giấc ngủ', exampleJp: '休みはおろか睡眠時間もない。', exampleVi: 'Đừng nói ngày nghỉ, thời gian ngủ còn không có.' },
      { word: '背景', reading: 'はいけい', romaji: 'haikei', sinoVi: 'BỐI CẢNH', meaningVi: 'Bối cảnh', exampleJp: '成長の背景は教育投資にほかならない。', exampleVi: 'Bối cảnh tăng trưởng chính là đầu tư giáo dục.' },
      { word: '真剣', reading: 'しんけん', romaji: 'shinken', sinoVi: 'CHÂN KIẾM', meaningVi: 'Nghiêm túc', exampleJp: '冗談どころではないほど真剣だ。', exampleVi: 'Nghiêm túc đến mức không thể nói đùa được.' },
      { word: '影響力', reading: 'えいきょうりょく', romaji: 'eikyouryoku', sinoVi: 'ẢNH HƯỞNG LỰC', meaningVi: 'Sức ảnh hưởng', exampleJp: 'SNSは若者ばかりかシニア層にも広まっている。', exampleVi: 'Mạng xã hội lan tỏa không chỉ giới trẻ mà cả người cao tuổi.' },
    ],
    grammar: [
      {
        pattern: '〜にほかならない',
        meaningVi: 'Không gì khác chính là... (khẳng định bản chất/nguyên nhân duy nhất)',
        structure: 'N / Vこと + にほかならない',
        explanation:
          'Bản chất: Nhấn mạnh dứt khoát rằng A chính là nguyên nhân hoặc bản chất đích thực, không thể có lý do nào khác.',
        examples: [
          { jp: '彼の成功は、誰にも負けない情熱の結果にほかならない。', vi: 'Thành công của anh ấy không gì khác chính là kết quả của nhiệt huyết không thua kém ai.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án khẳng định nguyên nhân duy nhất: この事件が起きたのは、確認不足（　）。',
            options: ['にほかならない', 'どころではない', 'はおろか', 'ばかりだ'],
            correctAnswer: 'にほかならない',
            explanation: 'Khẳng định sự thiếu kiểm tra chính là nguyên nhân -> にほかならない.',
          },
        ],
      },
      {
        pattern: '〜どころではない',
        meaningVi: 'Chẳng còn tâm trí / Điều kiện đâu mà làm N (vì bận/tệ hơn nhiều)',
        structure: 'N / Vる + どころではない',
        explanation:
          'Bản chất: Phủ định hoàn toàn khả năng làm N vì hiện trạng đang ở mức nghiêm trọng hoặc quá bận rộn.',
        examples: [
          { jp: '風邪で熱が高くて、仕事どころではない。', vi: 'Tôi sốt cao vì cảm nên chẳng còn sức đâu mà làm việc.' },
          { jp: '財布を落としてしまい、買い物どころではなくなった。', vi: 'Làm rơi ví rồi nên hết tâm trí mua sắm luôn.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền cấu trúc hợp ngữ cảnh: 試験の前日で、テレビを見る（　）。',
            options: ['どころではない', 'にほかならない', 'はおろか', 'に違いない'],
            correctAnswer: 'どころではない',
            explanation: 'Trước ngày thi nên chẳng rảnh mà xem TV -> Vる + どころではない.',
          },
        ],
      },
      {
        pattern: '〜ばかりか',
        meaningVi: 'Không những X mà ngay cả Y (tăng tiến mức độ)',
        structure: 'V/A(thông thường) · Naな/である · N + ばかりか',
        explanation:
          'Bản chất: Tương tự だけでなく nhưng mức độ bất ngờ ở vế sau cao hơn nhiều, hay đi cùng 〜さえ / 〜まで.',
        examples: [
          { jp: '彼は英語ばかりか、アラビア語まで話せる。', vi: 'Cậu ấy không những nói tiếng Anh mà còn nói được cả tiếng Ả Rập.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn liên từ tăng tiến: 風邪が治らない（　）、肺炎になってしまった。',
            options: ['ばかりか', 'はおろか', 'にほかならない', 'どころではない'],
            correctAnswer: 'ばかりか',
            explanation: 'Không những không khỏi cảm mà còn thành viêm phổi -> ばかりか.',
          },
        ],
      },
      {
        pattern: '〜はおろか',
        meaningVi: 'Đừng nói tới việc khó X, ngay cả việc dễ Y cũng không...',
        structure: 'N + はおろか〜（も・さえ）〜ない',
        explanation:
          'Bản chất: X là mức độ lớn/khó; Y là mức độ nhỏ/cơ bản. Nhấn mạnh cả Y đơn giản còn chẳng làm được thì đừng mơ tới X.',
        examples: [
          { jp: '忙しすぎて、海外旅行はおろか国内旅行にも行けない。', vi: 'Bận quá mức, đừng nói du lịch nước ngoài, đi du lịch trong nước còn chẳng đi được.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền mẫu nhấn mạnh phủ định: 車（　）、自転車さえ買えない。',
            options: ['はおろか', 'ばかりか', 'にほかならない', 'をもとに'],
            correctAnswer: 'はおろか',
            explanation: 'Đừng nói ô tô, ngay cả xe đạp cũng không mua nổi -> Nはおろか.',
          },
        ],
      },
    ],
  },
  {
    level: JlptLevel.N2,
    order: 70,
    slug: 'n2-bai-70-van-phong-thuong-mai-n2',
    title: 'Bài 70 · Tổng hợp N2 — Văn phong Báo chí & Thương mại',
    summary:
      'Làm chủ 4 cấu trúc văn phong nghi lễ và kinh doanh N2: ～に際して, ～にあたって, ～を踏まえて và ～に伴って.',
    isPro: true,
    objectives: [
      'Dùng đúng ～に際して và ～にあたって trong bài phát biểu khai mạc, ký kết, chuyển việc',
      'Xây dựng lập luận chiến lược dựa trên bài học quá khứ bằng ～を踏まえて',
      'Diễn đạt biến đổi đồng hành song song bằng ～に伴って',
    ],
    cultureTip:
      'Trong diễn văn nhậm chức hoặc hội nghị đối tác Nhật Bản, câu mở đầu 「開会にあたり、一言ご挨拶申し上げます」(Nhân dịp khai mạc, tôi xin đôi lời phát biểu) là nghi thức chuẩn mực.',
    dialogue: [
      {
        speaker: 'Trưởng dự án',
        gender: 'male',
        segments: [
          { text: '新サービスの' },
          { text: '開始', reading: 'かいし' },
          { text: 'にあたり、' },
          { text: '前回', reading: 'ぜんかい' },
          { text: 'の課題を踏まえて改善を行いました。' },
        ],
        romaji: 'Shin saabisu no kaishi ni atari, zenkai no kadai o fumaete kaizen o okonaimashita.',
        meaningVi: 'Nhân dịp ra mắt dịch vụ mới, chúng tôi đã cải tiến dựa trên các vấn đề của lần trước.',
      },
    ],
    vocabulary: [
      { word: '開会', reading: 'かいかい', romaji: 'kaikai', sinoVi: 'KHAI HỘI', meaningVi: 'Khai mạc', exampleJp: '開会にあたり社長が挨拶した。', exampleVi: 'Nhân dịp khai mạc, giám đốc đã phát biểu.' },
      { word: '出発', reading: 'しゅっぱつ', romaji: 'shuppatsu', sinoVi: 'XUẤT PHÁT', meaningVi: 'Khởi hành, xuất phát', exampleJp: '海外赴任に際して家族と相談した。', exampleVi: 'Khi chuẩn bị đi công tác nước ngoài, tôi đã bàn với gia đình.' },
      { word: '教訓', reading: 'きょうくん', romaji: 'kyoukun', sinoVi: 'GIÁO HUẤN', meaningVi: 'Bài học kinh nghiệm', exampleJp: '過去の教訓を踏まえて対策を練る。', exampleVi: 'Lập biện pháp dựa trên bài học quá khứ.' },
      { word: '少子化', reading: 'しょうしか', romaji: 'shoushika', sinoVi: 'THIỂU TỬ HÓA', meaningVi: 'Giảm tỷ lệ sinh', exampleJp: '少子化に伴って学校数が減っている。', exampleVi: 'Kèm theo tỷ lệ sinh giảm, số trường học cũng giảm.' },
      { word: '就職', reading: 'しゅうしょく', romaji: 'shuushoku', sinoVi: 'TỰU CHỨC', meaningVi: 'Tìm việc làm', exampleJp: '就職にあたって資格を取得した。', exampleVi: 'Chuẩn bị xin việc nên tôi đã lấy chứng chỉ.' },
      { word: '手続き', reading: 'てつづき', romaji: 'tetsuzuki', sinoVi: 'THỦ TỤC', meaningVi: 'Thủ tục', exampleJp: 'ご契約に際して必要な書類です。', exampleVi: 'Đây là giấy tờ cần thiết khi quý khách ký hợp đồng.' },
      { word: '反響', reading: 'はんきょう', romaji: 'hankyou', sinoVi: 'PHẢN HƯỞNG', meaningVi: 'Phản hồi, tiếng vang', exampleJp: '市場の反響を踏まえて次期製品を作る。', exampleVi: 'Làm sản phẩm tiếp theo dựa trên phản hồi thị trường.' },
      { word: '急速', reading: 'きゅうそく', romaji: 'kyuusoku', sinoVi: 'CẤP TỐC', meaningVi: 'Nhanh chóng', exampleJp: '技術革新に伴い仕事内容が変わる。', exampleVi: 'Cùng với đổi mới công nghệ, nội dung công việc thay đổi.' },
      { word: '開催', reading: 'かいさい', romaji: 'kaisai', sinoVi: 'KHAI TỔ CHỨC', meaningVi: 'Tổ chức (hội nghị/sự kiện)', exampleJp: '大会の開催にあたって協力を募る。', exampleVi: 'Nhân dịp tổ chức đại hội, kêu gọi sự hợp tác.' },
      { word: '実態', reading: 'じったい', romaji: 'jittai', sinoVi: 'THỰC THÁI', meaningVi: 'Thực trạng', exampleJp: '現場の実態を踏まえた政策が必要だ。', exampleVi: 'Cần chính sách dựa trên thực trạng hiện trường.' },
      { word: '拡大', reading: 'かくだい', romaji: 'kakudai', sinoVi: 'KHUẾCH ĐẠI', meaningVi: 'Mở rộng', exampleJp: '事業拡大に伴い社員を増員する。', exampleVi: 'Cùng với mở rộng kinh doanh, tăng thêm nhân sự.' },
      { word: '挨拶', reading: 'あいさつ', romaji: 'aisatsu', sinoVi: 'AI TẠP', meaningVi: 'Lời chào hỏi, phát biểu', exampleJp: '就任に際しご挨拶申し上げます。', exampleVi: 'Nhân dịp nhậm chức tôi xin phép gửi lời chào.' },
      { word: '注意点', reading: 'ちゅういてん', romaji: 'chuuiten', sinoVi: 'CHÚ Ý ĐIỂM', meaningVi: 'Điểm cần lưu ý', exampleJp: '利用に際しての注意点を確認する。', exampleVi: 'Kiểm tra điểm cần lưu ý khi sử dụng.' },
      { word: '成長', reading: 'せいちょう', romaji: 'seichou', sinoVi: 'TRƯỞNG THÀNH', meaningVi: 'Tăng trưởng', exampleJp: '経済成長に伴い生活水準が向上した。', exampleVi: 'Cùng với tăng trưởng kinh tế, mức sống nâng cao.' },
      { word: '導入', reading: 'どうにゅう', romaji: 'dounyuu', sinoVi: 'ĐẠO NHẬP', meaningVi: 'Đưa vào áp dụng', exampleJp: '新制度導入を踏まえて研修を開く。', exampleVi: 'Mở tập huấn trên cơ sở áp dụng chế độ mới.' },
    ],
    grammar: [
      {
        pattern: '〜に際して（にさいして）',
        meaningVi: 'Vào dịp / Khi tiến hành (sự kiện đặc biệt, trang trọng)',
        structure: 'Vる / N + に際して',
        explanation:
          'Bản chất: Trang trọng hơn とき, dùng tại thời điểm chuyển giao, ký kết, tham dự sự kiện quan trọng.',
        examples: [
          { jp: 'お申し込みに際して、身分証明書が必要です。', vi: 'Khi làm thủ tục đăng ký, quý khách cần mang giấy tờ tùy thân.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Chọn đáp án lịch sự: 卒業（　）、先生方へお礼の言葉を述べた。',
            options: ['に際して', 'に伴って', 'にかかわらず', 'どころではない'],
            correctAnswer: 'に際して',
            explanation: 'Vào dịp tốt nghiệp đặc biệt -> N + に際して.',
          },
        ],
      },
      {
        pattern: '〜にあたって / 〜にあたり',
        meaningVi: 'Nhân dịp bắt đầu / Trước thềm thực hiện N quan trọng',
        structure: 'Vる / N + にあたって / にあたり',
        explanation:
          'Bản chất: Rất giống に際して nhưng mang sắc thái hướng tới một bước khởi đầu mới đầy tích cực (lập công ty, khai mạc, bắt đầu dự án).',
        examples: [
          { jp: '新プロジェクトを始めるにあたり、メンバーを集めた。', vi: 'Nhân dịp bắt đầu dự án mới, tôi đã tập hợp thành viên.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Phát biểu lễ khai giảng: 新学期のスタート（　）、目標を決めましょう。',
            options: ['にあたって', 'にほかならず', 'をもとに', 'かねないで'],
            correctAnswer: 'にあたって',
            explanation: 'Dịp khởi đầu học kỳ mới -> にあたって.',
          },
        ],
      },
      {
        pattern: '〜を踏まえて（をふまえて）',
        meaningVi: 'Dựa trên / Căn cứ nhìn nhận từ (kinh nghiệm, phản hồi, kết quả)',
        structure: 'N + を踏まえて / を踏まえたN',
        explanation:
          'Bản chất: Xem xét kỹ thực tế hoặc bài học đã qua rồi mới đưa ra hành động, giải pháp mới hợp lý hơn.',
        examples: [
          { jp: '今回の反省を踏まえて、次はもっとうまくやりたい。', vi: 'Rút kinh nghiệm từ lần này, lần sau tôi muốn làm tốt hơn.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Hoàn thành câu công sở: ユーザーの意見（　）、デザインを修正しました。',
            options: ['を踏まえて', 'をめぐって', 'を問わず', 'はおろか'],
            correctAnswer: 'を踏まえて',
            explanation: 'Cân nhắc dựa trên ý kiến người dùng rồi chỉnh sửa -> を踏まえて.',
          },
        ],
      },
      {
        pattern: '〜に伴って（にともなって）',
        meaningVi: 'Cùng với sự biến đổi của A thì B cũng thay đổi theo',
        structure: 'Vる / N + に伴って / に伴うN',
        explanation:
          'Bản chất: Diễn tả hai biến đổi lớn về quy mô, xu hướng xã hội xảy ra đồng thời kéo theo nhau (văn phong trang trọng hơn につれて).',
        examples: [
          { jp: '人口の増加に伴って、住宅問題が深刻化した。', vi: 'Cùng với việc dân số tăng, vấn đề nhà ở trở nên nghiêm trọng.' },
        ],
        exercises: [
          {
            type: ExerciseType.CHOICE,
            prompt: 'Điền mẫu đồng biến đổi: 台風の接近（　）、風雨が強まっている。',
            options: ['に伴って', 'に際して', 'を踏まえて', 'に限らず'],
            correctAnswer: 'に伴って',
            explanation: 'Bão tiến gần kéo theo mưa gió mạnh lên -> に伴って.',
          },
        ],
      },
    ],
  },
];

