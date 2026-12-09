import { ExerciseType } from '@prisma/client';
import type { GrammarSeedItem, VocabSeedItem } from './types';

export const EXTRA_FULL_N3_VOCAB: Record<number, VocabSeedItem[]> = {
  51: [
    { word: '進路', reading: 'しんろ', romaji: 'shinro', sinoVi: 'TIẾN LỘ', meaningVi: 'Định hướng tương lai, nghề nghiệp', exampleJp: '卒業後の進路について先生と相談する。', exampleVi: 'Tôi trao đổi với thầy giáo về định hướng sau tốt nghiệp.' },
    { word: '志望', reading: 'しぼう', romaji: 'shibou', sinoVi: 'CHÍ VỌNG', meaningVi: 'Nguyện vọng, mong muốn thi/vào', exampleJp: '第一志望の大学に合格した。', exampleVi: 'Tôi đã đỗ vào trường đại học nguyện vọng một.' },
    { word: '方針', reading: 'ほうしん', romaji: 'houshin', sinoVi: 'PHƯƠNG CHÂM', meaningVi: 'Phương châm, đường lối', exampleJp: '新しい経営方針が発表された。', exampleVi: 'Phương châm kinh doanh mới đã được công bố.' },
    { word: '実行', reading: 'じっこう', romaji: 'jikkou', sinoVi: 'THỰC HÀNH', meaningVi: 'Thực thi, thực hiện', exampleJp: '立てた計画をすぐ実行に移す。', exampleVi: 'Đưa kế hoạch đã lập vào thực thi ngay.' },
    { word: '継続', reading: 'けいぞく', romaji: 'keizoku', sinoVi: 'KẾ TỤC', meaningVi: 'Tiếp tục duy trì', exampleJp: '語学学習は毎日継続することが大切だ。', exampleVi: 'Học ngoại ngữ quan trọng nhất là duy trì mỗi ngày.' },
    { word: '準備万端', reading: 'じゅんびばんたん', romaji: 'junbibantan', sinoVi: 'CHUẨN BỊ VẠN ĐOAN', meaningVi: 'Chuẩn bị chu toàn mọi thứ', exampleJp: '試験に向けて準備万端だ。', exampleVi: 'Tôi đã chuẩn bị mọi thứ sẵn sàng cho kỳ thi.' },
    { word: '見込み', reading: 'みこみ', romaji: 'mikomi', sinoVi: 'KIẾN', meaningVi: 'Triển vọng, dự kiến, khả năng', exampleJp: '今月中に完成する見込みです。', exampleVi: 'Dự kiến sẽ hoàn thành trong tháng này.' },
    { word: '調整', reading: 'ちょうせい', romaji: 'chousei', sinoVi: 'ĐIỀU CHỈNH', meaningVi: 'Điều chỉnh, sắp xếp lại', exampleJp: '来週のスケジュールを調整します。', exampleVi: 'Tôi sẽ điều chỉnh lại lịch trình tuần sau.' },
    { word: '確定', reading: 'かくてい', romaji: 'kakutei', sinoVi: 'XÁC ĐỊNH', meaningVi: 'Chốt chính thức, xác định', exampleJp: '出張の日程がようやく確定した。', exampleVi: 'Lịch công tác cuối cùng đã được chốt.' },
    { word: '挑戦', reading: 'ちょうせん', romaji: 'chousen', sinoVi: 'KHIÊU CHIẾN', meaningVi: 'Thử thách bản thân', exampleJp: '今年はJLPT N3に挑戦するつもりだ。', exampleVi: 'Năm nay tôi dự định thử sức với JLPT N3.' },
  ],
  52: [
    { word: '体調', reading: 'たいちょう', romaji: 'taichou', sinoVi: 'THỂ ĐIỀU', meaningVi: 'Tình trạng sức khỏe', exampleJp: '季節の変わり目は体調を崩しやすい。', exampleVi: 'Lúc giao mùa rất dễ suy giảm sức khỏe.' },
    { word: '減少', reading: 'げんしょう', romaji: 'genshou', sinoVi: 'GIẢM THIỂU', meaningVi: 'Sự suy giảm', exampleJp: '人口が年々減少する傾向にある。', exampleVi: 'Dân số có xu hướng giảm dần qua từng năm.' },
    { word: '増加', reading: 'ぞうか', romaji: 'zouka', sinoVi: 'TĂNG GIA', meaningVi: 'Sự gia tăng', exampleJp: '外国人観光客が急激に増加した。', exampleVi: 'Khách du lịch nước ngoài tăng đột biến.' },
    { word: '回復', reading: 'かいふく', romaji: 'kaifuku', sinoVi: 'HỒI PHỤC', meaningVi: 'Hồi phục, khôi phục', exampleJp: '十分な休養で体力が回復した。', exampleVi: 'Nhờ nghỉ ngơi đầy đủ mà thể lực đã hồi phục.' },
    { word: '予防', reading: 'よぼう', romaji: 'yobou', sinoVi: 'DỰ PHÒNG', meaningVi: 'Phòng ngừa, dự phòng', exampleJp: '手洗いとうがいで風邪を予防する。', exampleVi: 'Rửa tay và súc họng để phòng cảm cúm.' },
    { word: '不規則', reading: 'ふきそく', romaji: 'fukisoku', sinoVi: 'BẤT QUY TẮC', meaningVi: 'Không điều độ, thất thường', exampleJp: '不規則な生活を改めることにした。', exampleVi: 'Tôi quyết định sửa lại lối sống thất thường.' },
    { word: '悪化', reading: 'あっか', romaji: 'akka', sinoVi: 'ÁC HÓA', meaningVi: 'Trở nên xấu đi, trầm trọng hơn', exampleJp: '無理をすると症状が悪化しかねない。', exampleVi: 'Cố quá sức có thể khiến triệu chứng nặng thêm.' },
    { word: '定着', reading: 'ていちゃく', romaji: 'teichaku', sinoVi: 'ĐỊNH TRƯỚC', meaningVi: 'Bám rễ, trở thành nếp quen', exampleJp: '在宅勤務の働き方が社会に定着した。', exampleVi: 'Hình thức làm việc tại nhà đã thành nếp trong xã hội.' },
    { word: '意識', reading: 'いしき', romaji: 'ishiki', sinoVi: 'Ý THỨC', meaningVi: 'Ý thức, nhận thức', exampleJp: '健康への意識が年々高まっている。', exampleVi: 'Ý thức về sức khỏe ngày càng tăng cao.' },
    { word: '改善', reading: 'かいぜん', romaji: 'kaizen', sinoVi: 'CẢI THIỆN', meaningVi: 'Cải thiện, cải tiến', exampleJp: '職場の労働環境が改善された。', exampleVi: 'Môi trường làm việc ở công sở đã được cải thiện.' },
  ],
  53: [
    { word: '影響', reading: 'えいきょう', romaji: 'eikyou', sinoVi: 'ẢNH HƯỞNG', meaningVi: 'Sự ảnh hưởng', exampleJp: 'SNSは若者の言葉遣いに大きな影響を与える。', exampleVi: 'Mạng xã hội ảnh hưởng lớn đến cách dùng từ của giới trẻ.' },
    { word: '原因', reading: 'げんいん', romaji: 'genin', sinoVi: 'NGUYÊN NHÂN', meaningVi: 'Nguyên nhân', exampleJp: '事故の詳しい原因を調査している。', exampleVi: 'Đang điều tra nguyên nhân chi tiết của vụ tai nạn.' },
    { word: '結果', reading: 'けっか', romaji: 'kekka', sinoVi: 'KẾT QUẢ', meaningVi: 'Kết quả', exampleJp: '努力のおかげで良い結果が出た。', exampleVi: 'Nhờ nỗ lực mà đã có kết quả tốt.' },
    { word: '被害', reading: 'ひがい', romaji: 'higai', sinoVi: 'BỊ HẠI', meaningVi: 'Thiệt hại', exampleJp: '地震によって大きな被害が発生した。', exampleVi: 'Thiệt hại lớn đã xảy ra do động đất.' },
    { word: '支援', reading: 'しえん', romaji: 'shien', sinoVi: 'CHI VIỆN', meaningVi: 'Hỗ trợ, chi viện', exampleJp: '多くのボランティアの支援によって救われた。', exampleVi: 'Nhờ sự hỗ trợ của nhiều tình nguyện viên mà đã được cứu giúp.' },
    { word: '工夫', reading: 'くふう', romaji: 'kufuu', sinoVi: 'CÔNG PHU', meaningVi: 'Xoay xở sáng tạo, cải tiến mẹo hay', exampleJp: '時間がないときは勉強方法を工夫する。', exampleVi: 'Khi ít thời gian thì sáng tạo cách học hiệu quả hơn.' },
    { word: '責任', reading: 'せきにん', romaji: 'sekinin', sinoVi: 'TRÁCH NHIỆM', meaningVi: 'Trách nhiệm', exampleJp: '自分のミスなので責任を取るつもりだ。', exampleVi: 'Vì là lỗi của mình nên tôi định sẽ chịu trách nhiệm.' },
    { word: '解決', reading: 'かいけつ', romaji: 'kaiketsu', sinoVi: 'GIẢI QUYẾT', meaningVi: 'Giải quyết', exampleJp: '話し合いによって問題が解決した。', exampleVi: 'Vấn đề đã được giải quyết nhờ trao đổi.' },
    { word: '発展', reading: 'はってん', romaji: 'hatten', sinoVi: 'PHÁT TRIỂN', meaningVi: 'Phát triển', exampleJp: '技術の発展のおかげで生活が便利になった。', exampleVi: 'Nhờ sự phát triển công nghệ mà cuộc sống tiện lợi hơn.' },
    { word: '事情', reading: 'じじょう', romaji: 'jijou', sinoVi: 'SỰ TÌNH', meaningVi: 'Hoàn cảnh, lý do riêng', exampleJp: '家庭の事情で一時帰国することになった。', exampleVi: 'Do hoàn cảnh gia đình nên tôi phải về nước tạm thời.' },
  ],
  54: [
    { word: '判断', reading: 'はんだん', romaji: 'handan', sinoVi: 'PHÁN ĐOÁN', meaningVi: 'Phán đoán, đánh giá', exampleJp: '状況を見て冷静に判断する必要がある。', exampleVi: 'Cần nhìn tình hình để phán đoán bình tĩnh.' },
    { word: '予想', reading: 'よそう', romaji: 'yosou', sinoVi: 'DỰ TƯỞNG', meaningVi: 'Dự đoán, phỏng đoán', exampleJp: 'テストは予想よりずっと難しかった。', exampleVi: 'Bài thi khó hơn nhiều so với dự đoán.' },
    { word: '事実', reading: 'じじつ', romaji: 'jijitsu', sinoVi: 'SỰ THỰC', meaningVi: 'Sự thật, thực tế', exampleJp: 'それは誰でも知っている事実だ。', exampleVi: 'Đó là sự thật mà ai cũng biết.' },
    { word: '誤解', reading: 'ごかい', romaji: 'gokai', sinoVi: 'NGỘ GIẢI', meaningVi: 'Hiểu lầm', exampleJp: '説明が足りなくて相手に誤解された。', exampleVi: 'Vì giải thích thiếu nên bị đối phương hiểu lầm.' },
    { word: '確信', reading: 'かくしん', romaji: 'kakushin', sinoVi: 'XÁC TÍN', meaningVi: 'Tin chắc, xác tín', exampleJp: '彼の成功を確信している。', exampleVi: 'Tôi tin chắc vào thành công của anh ấy.' },
    { word: '疑問', reading: 'ぎもん', romaji: 'gimon', sinoVi: 'NGHI VẤN', meaningVi: 'Nghi vấn, thắc mắc', exampleJp: 'その説明にはいくつか疑問が残る。', exampleVi: 'Trong lời giải thích đó vẫn còn vài điểm nghi vấn.' },
    { word: '可能性', reading: 'かのうせい', romaji: 'kanousei', sinoVi: 'KHẢ NĂNG TÍNH', meaningVi: 'Khả năng xảy ra', exampleJp: '明日は雨が降る可能性が高い。', exampleVi: 'Ngày mai khả năng cao sẽ có mưa.' },
    { word: '当然', reading: 'とうぜん', romaji: 'touzen', sinoVi: 'ĐƯƠNG NHIÊN', meaningVi: 'Đương nhiên, tất nhiên', exampleJp: '約束を守るのは当然のことだ。', exampleVi: 'Giữ lời hứa là điều đương nhiên.' },
    { word: '怪しい', reading: 'あやしい', romaji: 'ayashii', sinoVi: 'QUÁI', meaningVi: 'Đáng ngờ, khả nghi', exampleJp: '空模様が少し怪しくなってきた。', exampleVi: 'Bầu trời bắt đầu trông hơi đáng ngờ (sắp mưa).' },
    { word: '確かめる', reading: 'たしかめる', romaji: 'tashikameru', sinoVi: 'XÁC', meaningVi: 'Xác nhận lại cho chắc', exampleJp: '出発前に忘れ物がないか確かめる。', exampleVi: 'Kiểm tra lại trước khi xuất phát xem có quên đồ không.' },
  ],
  55: [
    { word: '普及', reading: 'ふきゅう', romaji: 'fukyuu', sinoVi: 'PHỔ CẬP', meaningVi: 'Phổ biến rộng rãi', exampleJp: 'スマートフォンが急速に普及しつつある。', exampleVi: 'Điện thoại thông minh đã phổ cập nhanh chóng.' },
    { word: '進行', reading: 'しんこう', romaji: 'shinkou', sinoVi: 'TIẾN HÀNH', meaningVi: 'Tiến triển, diễn tiến', exampleJp: '工事は予定通り順調に進行している。', exampleVi: 'Công trình đang tiến triển thuận lợi đúng kế hoạch.' },
    { word: '完成', reading: 'かんせい', romaji: 'kansei', sinoVi: 'HOÀN THÀNH', meaningVi: 'Hoàn thiện, hoàn tất', exampleJp: '新しい図書館が来月完成する予定だ。', exampleVi: 'Thư viện mới dự kiến hoàn thành vào tháng sau.' },
    { word: '成長', reading: 'せいちょう', romaji: 'seichou', sinoVi: 'TRƯỞNG THÀNH', meaningVi: 'Trưởng thành, phát triển', exampleJp: '子どもたちの成長を見るのが楽しみだ。', exampleVi: 'Thật vui khi nhìn thấy sự trưởng thành của bọn trẻ.' },
    { word: '達成', reading: 'たっせい', romaji: 'tassei', sinoVi: 'ĐẠT THÀNH', meaningVi: 'Đạt được (mục tiêu)', exampleJp: 'ついに年間の売上目標を達成した。', exampleVi: 'Cuối cùng đã đạt được mục tiêu doanh số cả năm.' },
    { word: '途中', reading: 'とちゅう', romaji: 'tochuu', sinoVi: 'ĐỒ TRUNG', meaningVi: 'Giữa đường, đang dở chừng', exampleJp: '帰り道の途中で友達に会った。', exampleVi: 'Trên đường về tôi tình cờ gặp bạn.' },
    { word: '段階', reading: 'だんかい', romaji: 'dankai', sinoVi: 'ĐOẠN GIAI', meaningVi: 'Giai đoạn, bước', exampleJp: '今はまだ企画を検討している段階です。', exampleVi: 'Hiện tại vẫn đang ở giai đoạn xem xét kế hoạch.' },
    { word: '次第に', reading: 'しだいに', romaji: 'shidaini', sinoVi: 'THỨ ĐỆ', meaningVi: 'Dần dần, từng bước', exampleJp: '空が次第に明るくなってきた。', exampleVi: 'Bầu trời dần dần trở nên sáng rõ.' },
    { word: '直前', reading: 'ちょくぜん', romaji: 'chokuzen', sinoVi: 'TRỰC TIỀN', meaningVi: 'Ngay sát trước lúc', exampleJp: '試験の直前になって緊張してきた。', exampleVi: 'Sát ngay trước kỳ thi lại thấy hồi hộp.' },
    { word: '直後', reading: 'ちょくご', romaji: 'chokugo', sinoVi: 'TRỰC HẬU', meaningVi: 'Ngay ngay sau khi', exampleJp: '卒業した直後に日本へ渡った。', exampleVi: 'Ngay sau khi tốt nghiệp tôi đã sang Nhật.' },
  ],
  56: [
    { word: '仮に', reading: 'かりに', romaji: 'karini', sinoVi: 'GIẢ', meaningVi: 'Giả sử rằng', exampleJp: '仮に合格したとしても、まだ油断できない。', exampleVi: 'Giả sử có đỗ đi chăng nữa thì vẫn chưa thể chủ quan.' },
    { word: '条件', reading: 'じょうけん', romaji: 'jouken', sinoVi: 'ĐIỀU KIỆN', meaningVi: 'Điều kiện', exampleJp: '労働条件をよく読んでから契約する。', exampleVi: 'Đọc kỹ điều kiện lao động rồi mới ký hợp đồng.' },
    { word: '想像', reading: 'そうぞう', romaji: 'souzou', sinoVi: 'TƯỞNG TƯỢNG', meaningVi: 'Tưởng tượng', exampleJp: '宇宙に住む生活を想像してみた。', exampleVi: 'Tôi thử tưởng tượng cuộc sống ngoài vũ trụ.' },
    { word: '後悔', reading: 'こうかい', romaji: 'koukai', sinoVi: 'HẬU HỐI', meaningVi: 'Hối hận', exampleJp: 'あとで後悔しないように今すぐ行動しよう。', exampleVi: 'Hãy hành động ngay để sau này không phải hối hận.' },
    { word: '勇気', reading: 'ゆうき', romaji: 'yuuki', sinoVi: 'DŨNG KHÍ', meaningVi: 'Dũng khí, sự can đảm', exampleJp: '勇気を出してスピーチ大会に参加した。', exampleVi: 'Tôi đã lấy hết can đảm tham gia cuộc thi hùng biện.' },
    { word: '機会', reading: 'きかい', romaji: 'kikai', sinoVi: 'CƠ HỘI', meaningVi: 'Cơ hội, dịp', exampleJp: 'もし機会があれば京都に住んでみたい。', exampleVi: 'Nếu có cơ hội tôi muốn thử sống ở Kyoto.' },
    { word: '節約', reading: 'せつやく', romaji: 'setsuyaku', sinoVi: 'TIẾT ƯỚC', meaningVi: 'Tiết kiệm', exampleJp: '電気代を節約するためにこまめに消す。', exampleVi: 'Tắt điện thường xuyên để tiết kiệm tiền điện.' },
    { word: '我慢', reading: 'がまん', romaji: 'gaman', sinoVi: 'NGÃ MẠN', meaningVi: 'Nhẫn nhịn, chịu đựng', exampleJp: '眠くても試験まで我慢するしかない。', exampleVi: 'Dù buồn ngủ cũng đành nhịn đến lúc thi.' },
    { word: '実現可能', reading: 'じつげんかのう', romaji: 'jitsugenkanou', sinoVi: 'THỰC HIỆN KHẢ NĂNG', meaningVi: 'Khả thi, thực hiện được', exampleJp: 'アイデアさえ良ければ実現可能だ。', exampleVi: 'Chỉ cần ý tưởng hay thì có thể hiện thực hóa.' },
    { word: '後悔先に立たず', reading: 'こうかいさきにたたず', romaji: 'koukaisakinitatazu', sinoVi: 'HẬU HỐI TIÊN LẬP', meaningVi: 'Hối hận thì việc đã rồi', exampleJp: 'もっと早く相談すればよかったのに。', exampleVi: 'Giá như đã hỏi ý kiến sớm hơn thì hay biết mấy.' },
  ],
  57: [
    { word: '期待', reading: 'きたい', romaji: 'kitai', sinoVi: 'KỲ ĐÃI', meaningVi: 'Kỳ vọng, mong đợi', exampleJp: '新作映画に大きな期待を寄せている。', exampleVi: 'Tôi đặt nhiều kỳ vọng vào bộ phim mới.' },
    { word: '不満', reading: 'ふまん', romaji: 'fuman', sinoVi: 'BẤT MÃN', meaningVi: 'Bất mãn, không hài lòng', exampleJp: '給料は高いものの、残業の多さに不満がある。', exampleVi: 'Tuy lương cao nhưng tôi không hài lòng vì tăng ca nhiều.' },
    { word: '失望', reading: 'しつぼう', romaji: 'shitsubou', sinoVi: 'THẤT VỌNG', meaningVi: 'Thất vọng', exampleJp: '期待していたわりに、中身には少し失望した。', exampleVi: 'So với kỳ vọng thì nội dung hơi gây thất vọng.' },
    { word: '文句', reading: 'もんく', romaji: 'monku', sinoVi: 'VĂN CÚ', meaningVi: 'Phàn nàn, cằn nhằn', exampleJp: '自分は何もしないくせに文句ばかり言う。', exampleVi: 'Bản thân chẳng làm gì mà suốt ngày chê trách.' },
    { word: '評価', reading: 'ひょうか', romaji: 'hyouka', sinoVi: 'BÌNH GIÁ', meaningVi: 'Đánh giá', exampleJp: '値段のわりに、この店の料理は評価が高い。', exampleVi: 'So với giá tiền thì món ăn quán này được đánh giá cao.' },
    { word: '欠点', reading: 'けってん', romaji: 'ketten', sinoVi: 'KHUYẾT ĐIỂM', meaningVi: 'Khuyết điểm, nhược điểm', exampleJp: '長所もあれば欠点もあるのは当然だ。', exampleVi: 'Có ưu điểm thì cũng có khuyết điểm là đương nhiên.' },
    { word: '魅力', reading: 'みりょく', romaji: 'miryoku', sinoVi: 'MỊ LỰC', meaningVi: 'Sức hấp dẫn, nét cuốn hút', exampleJp: '古い街並みがこの町の魅力です。', exampleVi: 'Những dãy phố cổ là sức hút của thị trấn này.' },
    { word: '価値', reading: 'かち', romaji: 'kachi', sinoVi: 'GIÁ TRỊ', meaningVi: 'Giá trị', exampleJp: '苦労してでも挑戦する価値がある。', exampleVi: 'Dù vất vả cũng đáng giá để thử sức.' },
    { word: '納得', reading: 'なっとく', romaji: 'nattoku', sinoVi: 'NẠP ĐẮC', meaningVi: 'Tâm phục, hiểu và đồng ý', exampleJp: '先生の丁寧な説明でようやく納得した。', exampleVi: 'Nhờ lời giải thích kỹ của thầy tôi mới thông suốt.' },
    { word: '反省', reading: 'はんせい', romaji: 'hansei', sinoVi: 'PHẢN TỈNH', meaningVi: 'Tự kiểm điểm, suy ngẫm lại', exampleJp: '同じ失敗を繰り返さないように反省する。', exampleVi: 'Tự rút kinh nghiệm để không lặp lại lỗi cũ.' },
  ],
  58: [
    { word: '範囲', reading: 'はんい', romaji: 'hani', sinoVi: 'PHẠM VI', meaningVi: 'Phạm vi', exampleJp: '試験の範囲を先生に確認しておこう。', exampleVi: 'Hãy hỏi xác nhận trước phạm vi thi với thầy.' },
    { word: '程度', reading: 'ていど', romaji: 'teido', sinoVi: 'TRÌNH ĐỘ', meaningVi: 'Mức độ, trình độ', exampleJp: '日常会話ができる程度の日本語力がある。', exampleVi: 'Tôi có trình độ tiếng Nhật ở mức giao tiếp hàng ngày.' },
    { word: '比較', reading: 'ひかく', romaji: 'hikaku', sinoVi: 'TỶ GIẢO', meaningVi: 'So sánh', exampleJp: '二つの製品の性能を比較して選ぶ。', exampleVi: 'So sánh hiệu năng của hai sản phẩm rồi chọn.' },
    { word: '共通', reading: 'きょうつう', romaji: 'kyoutsuu', sinoVi: 'CỘNG THÔNG', meaningVi: 'Chung, tương đồng', exampleJp: '私たちには音楽という共通の趣味がある。', exampleVi: 'Chúng tôi có sở thích chung là âm nhạc.' },
    { word: '特徴', reading: 'とくちょう', romaji: 'tokuchou', sinoVi: 'ĐẶC TRƯNG', meaningVi: 'Đặc trưng, nét nổi bật', exampleJp: 'この地域の方言には独特の特徴がある。', exampleVi: 'Phương ngữ vùng này có nét đặc trưng riêng.' },
    { word: '増加傾向', reading: 'ぞうかけいこう', romaji: 'zoukakeikou', sinoVi: 'TĂNG GIA KHUYNH HƯỚNG', meaningVi: 'Xu hướng tăng lên', exampleJp: '物価が上がるばかりで貯金が減っている。', exampleVi: 'Vật giá chỉ toàn tăng nên tiền tiết kiệm giảm dần.' },
    { word: '上限', reading: 'じょうげん', romaji: 'jougen', sinoVi: 'THƯỢNG HẠN', meaningVi: 'Giới hạn trên, mức tối đa', exampleJp: '補助金には一定の金額上限がある。', exampleVi: 'Tiền trợ cấp có mức trần nhất định.' },
    { word: '基本', reading: 'きほん', romaji: 'kihon', sinoVi: 'CƠ BẢN', meaningVi: 'Cơ bản, nền tảng', exampleJp: '応用だけでなく基本もしっかり押さえる。', exampleVi: 'Không chỉ phần nâng cao mà phần cơ bản cũng phải nắm chắc.' },
    { word: '応用', reading: 'おうよう', romaji: 'ouyou', sinoVi: 'ỨNG DỤNG', meaningVi: 'Ứng dụng, vận dụng', exampleJp: '学んだ知識を実際の仕事に応用する。', exampleVi: 'Vận dụng kiến thức đã học vào công việc thực tế.' },
    { word: '充実', reading: 'じゅうじつ', romaji: 'juujitsu', sinoVi: 'SUNG THỰC', meaningVi: 'Phong phú, viên mãn, đầy đủ', exampleJp: '勉強も遊びも充実した大学生活だった。', exampleVi: 'Quãng đời đại học trọn vẹn cả việc học lẫn vui chơi.' },
  ],
  59: [
    { word: '承知', reading: 'しょうち', romaji: 'shouchi', sinoVi: 'THỪA TRI', meaningVi: 'Hiểu và tuân theo (kính ngữ)', exampleJp: 'ご指示の件、承知いたしました。', exampleVi: 'Tôi đã rõ vấn đề ngài chỉ thị ạ.' },
    { word: '拝見', reading: 'はいけん', romaji: 'haiken', sinoVi: 'BÁI KIẾN', meaningVi: 'Xem (khiêm nhường ngữ của 見る)', exampleJp: '送っていただいた資料を拝見しました。', exampleVi: 'Tôi đã xem qua tài liệu anh/chị gửi ạ.' },
    { word: '伺う', reading: 'うかがう', romaji: 'ukagau', sinoVi: 'TỰ', meaningVi: 'Hỏi / Đến thăm (khiêm nhường ngữ)', exampleJp: '明日、御社にお伺いしてもよろしいでしょうか。', exampleVi: 'Ngày mai tôi xin phép ghé quý công ty được không ạ?' },
    { word: '参る', reading: 'まいる', romaji: 'mairu', sinoVi: 'THAM', meaningVi: 'Đi / Đến (khiêm nhường ngữ của 行く・来る)', exampleJp: 'ただいま社長がこちらへ参ります。', exampleVi: 'Ngay bây giờ giám đốc sẽ tới đây ạ.' },
    { word: '申す', reading: 'もうす', romaji: 'mousu', sinoVi: 'THÂN', meaningVi: 'Nói / Tên là (khiêm nhường ngữ của 言う)', exampleJp: 'ABC商事の佐藤と申します。', exampleVi: 'Tôi tên là Sato thuộc công ty thương mại ABC ạ.' },
    { word: 'いらっしゃる', reading: 'いらっしゃる', romaji: 'irassharu', sinoVi: '', meaningVi: 'Ở / Đi / Đến (tôn kính ngữ)', exampleJp: '部長はただいま会議室にいらっしゃいます。', exampleVi: 'Trưởng phòng hiện đang ở phòng họp ạ.' },
    { word: '召し上がる', reading: 'めしあがる', romaji: 'meshiagaru', sinoVi: 'TRIỆU THƯỢNG', meaningVi: 'Ăn / Uống (tôn kính ngữ)', exampleJp: 'どうぞ温かいお茶を召し上がってください。', exampleVi: 'Xin mời quý khách dùng trà nóng ạ.' },
    { word: 'ご覧になる', reading: 'ごらんになる', romaji: 'goranninaru', sinoVi: 'LÃM', meaningVi: 'Xem (tôn kính ngữ của 見る)', exampleJp: 'こちらのパンフレットをご覧になりましたか。', exampleVi: 'Quý khách đã xem tờ giới thiệu này chưa ạ?' },
    { word: 'ご存知', reading: 'ごぞんじ', romaji: 'gozonji', sinoVi: 'TỒN TRI', meaningVi: 'Biết (tôn kính ngữ của 知っている)', exampleJp: '田中様のご連絡先をご存知ですか。', exampleVi: 'Anh/chị có biết thông tin liên hệ của ngài Tanaka không ạ?' },
    { word: 'お手数', reading: 'おてすう', romaji: 'otesuu', sinoVi: 'THỦ SỐ', meaningVi: 'Sự phiền hà, công sức giúp đỡ', exampleJp: 'お手数ですが、もう一度お送りいただけますか。', exampleVi: 'Xin lỗi làm phiền anh/chị, vui lòng gửi lại lần nữa được không ạ?' },
  ],
  60: [
    { word: '視点', reading: 'してん', romaji: 'shiten', sinoVi: 'THỊ ĐIỂM', meaningVi: 'Góc nhìn, quan điểm', exampleJp: '相手の視点に立って考えることが大切だ。', exampleVi: 'Điều quan trọng là suy nghĩ trên lập trường của đối phương.' },
    { word: '意見', reading: 'いけん', romaji: 'iken', sinoVi: 'Ý KIẾN', meaningVi: 'Ý kiến, quan điểm', exampleJp: '会議で積極的に自分の意見を述べた。', exampleVi: 'Tôi đã tích cực nêu ý kiến của mình trong cuộc họp.' },
    { word: '話題', reading: 'わだい', romaji: 'wadai', sinoVi: 'THOẠI ĐỀ', meaningVi: 'Đề tài, chủ đề nói chuyện', exampleJp: 'そのニュースは今、世界中で話題になっている。', exampleVi: 'Tin tức đó hiện đang thành đề tài bàn tán khắp thế giới.' },
    { word: '主張', reading: 'しゅちょう', romaji: 'shuchou', sinoVi: 'CHỦ TRƯƠNG', meaningVi: 'Chủ trương, khẳng định lập trường', exampleJp: '彼女は自分の正しさを強く主張した。', exampleVi: 'Cô ấy khẳng định mạnh mẽ sự đúng đắn của mình.' },
    { word: '報道', reading: 'ほうどう', romaji: 'houdou', sinoVi: 'BÁO ĐẠO', meaningVi: 'Đưa tin, báo chí đưa tin', exampleJp: 'テレビの報道によると台風が近づいているそうだ。', exampleVi: 'Theo bản tin truyền hình thì bão đang tiến gần.' },
    { word: '現代社会', reading: 'げんだいしゃかい', romaji: 'gendaishakai', sinoVi: 'HIỆN ĐẠI XÃ HỘI', meaningVi: 'Xã hội hiện đại', exampleJp: '現代社会にとってインターネットは欠かせない。', exampleVi: 'Đối với xã hội hiện đại, Internet là không thể thiếu.' },
    { word: '価値観', reading: 'かちかん', romaji: 'kachikan', sinoVi: 'GIÁ TRỊ QUAN', meaningVi: 'Hệ giá trị quan', exampleJp: '世代によって仕事への価値観が大きく異なる。', exampleVi: 'Tùy thế hệ mà quan điểm giá trị về công việc khác nhau.' },
    { word: '共通点', reading: 'きょうつうてん', romaji: 'kyoutsuuten', sinoVi: 'CỘNG THÔNG ĐIỂM', meaningVi: 'Điểm chung', exampleJp: '両国の文化には意外な共通点が多い。', exampleVi: 'Văn hóa hai nước có nhiều điểm chung bất ngờ.' },
    { word: '根拠', reading: 'こんきょ', romaji: 'konkyo', sinoVi: 'CĂN CỨ', meaningVi: 'Căn cứ, cơ sở lập luận', exampleJp: '根拠のない噂を信じてはいけない。', exampleVi: 'Không nên tin những lời đồn vô căn cứ.' },
    { word: '結論', reading: 'けつろん', romaji: 'ketsuron', sinoVi: 'KẾT LUẬN', meaningVi: 'Kết luận', exampleJp: '長い議論の末、ついに結論に達した。', exampleVi: 'Sau cuộc thảo luận dài cuối cùng cũng đi đến kết luận.' },
  ],
};

export const EXTRA_FULL_N3_GRAMMAR: Record<number, GrammarSeedItem[]> = {
  51: [
    {
      pattern: '〜べきだ / 〜べきではない',
      meaningVi: 'Nên làm / Không nên làm (trách nhiệm, đạo lý chung)',
      structure: 'Vる + べきだ（する → すべきだ・するべきだ）',
      explanation:
        'Diễn tả việc nên làm hay không nên làm xuất phát từ trách nhiệm, lẽ phải hoặc nguyên tắc chung.\nLưu ý chia động từ: する → すべきだ hoặc するべきだ.\nPhân biệt với ほうがいい: ほうがいい là lời khuyên cá nhân nhẹ nhàng, còn べきだ nhấn mạnh nghĩa vụ, đạo lý.',
      examples: [
        { jp: '約束の時間はしっかり守るべきだ。', vi: 'Thời gian đã hẹn thì nên tuân thủ nghiêm túc.' },
        { jp: '人の秘密を勝手に話すべきではない。', vi: 'Không nên tùy tiện kể bí mật của người khác.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '学生なら毎日少しずつでも復習（　）だ。',
          options: ['するべき', 'しべき', 'したべき', 'しないべき'],
          correctAnswer: 'するべき',
          explanation: 'Động từ thể từ điển (hoặc する → すべき / するべき) kết hợp trực tiếp với べきだ.',
        },
      ],
    },
  ],
  52: [
    {
      pattern: '〜っぱなし',
      meaningVi: 'Cứ để nguyên trạng thái V mà không dọn dẹp / xử lý',
      structure: 'Vます (bỏ ます) + っぱなし（だ / にする）',
      explanation:
        'Diễn tả hành động đã làm xong nhưng cứ bỏ mặc nguyên hiện trạng kéo dài, thường mang hàm ý phê phán nhẹ (quên tắt đèn, mở cửa không đóng...).',
      examples: [
        { jp: '電気をつけっぱなしで寝てしまった。', vi: 'Tôi cứ để nguyên đèn sáng rồi ngủ thiếp đi mất.' },
        { jp: '窓を開けっぱなしにすると虫が入りますよ。', vi: 'Nếu cứ để cửa sổ mở toang thế thì côn trùng bay vào đấy.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'テレビを（　）出かけてしまった。',
          options: ['つけっぱなしで', 'つけるっぱなしで', 'つけたっぱなしで', 'つけぎみで'],
          correctAnswer: 'つけっぱなしで',
          explanation: '〜っぱなし gắn trực tiếp vào động từ bỏ ます (つけ + っぱなし) chỉ trạng thái bỏ mặc.',
        },
      ],
    },
  ],
  53: [
    {
      pattern: '〜かわりに',
      meaningVi: 'Thay cho / Đổi lại (bù trừ hai mặt)',
      structure: 'Vる / Nの + かわりに',
      explanation:
        'Có 2 sắc thái quan trọng ở N3:\n(1) Thay thế: Không làm A mà làm B thay vào đó.\n(2) Đổi lại / Bù lại: Có nhược điểm A nhưng đổi lại có ưu điểm B.',
      examples: [
        { jp: '電車に乗るかわりに、駅まで歩いて行った。', vi: 'Thay vì đi tàu điện, tôi đã đi bộ ra ga.' },
        { jp: 'この部屋は少し狭いかわりに、家賃が安い。', vi: 'Căn phòng này tuy hơi chật nhưng bù lại tiền nhà rẻ.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '今日は田中さんが来られないので、私が（　）説明します。',
          options: ['かわりに', 'おかげで', 'せいで', 'ばかりに'],
          correctAnswer: 'かわりに',
          explanation: 'かわりに mang nghĩa "thay cho / thay thế" ai đó làm việc gì.',
        },
      ],
    },
  ],
  54: [
    {
      pattern: '〜らしい / 〜みたいだ',
      meaningVi: 'Hình như / Nghe nói (truyền đạt) · Trông giống như (trực giác)',
      structure: 'V・A・N (thể thông thường; Aな/N bỏ だ với らしい)',
      explanation:
        'Phân biệt cặp suy đoán N3:\n• らしい: Dựa trên thông tin nghe kể, tin tức đáng tin cậy ("nghe nói là..."). Ngoài ra còn chỉ tính chất điển hình (男らしい = nam tính).\n• みたいだ: Suy đoán từ cảm quan mắt thấy tai nghe hoặc so sánh ví von ("trông như thể...").',
      examples: [
        { jp: 'ニュースによると、来週は桜が満開になるらしい。', vi: 'Theo tin tức thì hình như tuần sau hoa anh đào sẽ nở rộ.' },
        { jp: '外が濡れているから、雨が降ったみたいだ。', vi: 'Bên ngoài ướt hết rồi nên trông có vẻ như trời đã mưa.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '天気予報によると、午後は晴れる（　）。',
          options: ['らしい', 'に違いない', 'わけがない', 'はずだ'],
          correctAnswer: 'らしい',
          explanation: 'Khi trích nguồn tin nghe được (天気予報によると), dùng 〜らしい để truyền đạt khách quan.',
        },
      ],
    },
  ],
  55: [
    {
      pattern: '〜かける / 〜かけの',
      meaningVi: 'Làm dở nửa chừng / Sắp sửa',
      structure: 'Vます (bỏ ます) + かける / かけだ / かけのN',
      explanation:
        'Diễn tả hành động đã bắt đầu thực hiện nhưng đang dừng giữa chừng (nấu dở, đọc dở) hoặc sự việc đang chớm bắt đầu/sắp xảy ra.',
      examples: [
        { jp: '読みかけの本を机の上に置いたまま寝た。', vi: 'Tôi để nguyên quyển sách đọc dở trên bàn rồi đi ngủ.' },
        { jp: '何か言いかけて、彼は急に黙ってしまった。', vi: 'Anh ấy định nói gì đó dở chừng rồi bỗng nhiên im bặt.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '食べ（　）のりんごが冷蔵庫に入っている。',
          options: ['かけ', 'つつ', 'てくる', 'ばかり'],
          correctAnswer: 'かけ',
          explanation: '食べかけのりんご = quả táo đang ăn dở.',
        },
      ],
    },
  ],
  56: [
    {
      pattern: '〜てはじめて',
      meaningVi: 'Sau khi trải qua V rồi mới lần đầu tiên nhận ra / hiểu được',
      structure: 'Vて + はじめて',
      explanation:
        'Nhấn mạnh một nhận thức sâu sắc hay bước ngoặt chỉ xuất hiện sau khi đã thực sự trải qua hành động phía trước.',
      examples: [
        { jp: '病気になってはじめて、健康の大切さに気づいた。', vi: 'Sau khi bị ốm mới lần đầu nhận ra tầm quan trọng của sức khỏe.' },
        { jp: '日本に来てはじめて、本物の雪を見た。', vi: 'Sau khi sang Nhật tôi mới lần đầu tiên thấy tuyết thật.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '一人暮らしを（　）はじめて、親のありがたみがわかった。',
          options: ['して', 'したら', 'すれば', 'しても'],
          correctAnswer: 'して',
          explanation: 'Cấu trúc chuẩn là Vて + はじめて ("sau khi V mới nhận ra").',
        },
      ],
    },
  ],
  57: [
    {
      pattern: '〜といっても',
      meaningVi: 'Tuy nói là X nhưng thực tế không đến mức như người ta tưởng',
      structure: 'Thể thông thường / N + といっても',
      explanation:
        'Dùng để đính chính nhẹ kỳ vọng của người nghe: thừa nhận một sự thật nhưng thu hẹp quy mô thực tế của nó.',
      examples: [
        { jp: '料理ができるといっても、卵焼きぐらいしか作れません。', vi: 'Tuy nói là biết nấu ăn, nhưng thực ra chỉ làm được mấy món như trứng cuộn thôi.' },
        { jp: '冬といっても、この地方はあまり寒くない。', vi: 'Tuy bảo là mùa đông nhưng vùng này không lạnh lắm đâu.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '日本語が話せる（　）、まだ簡単な挨拶程度です。',
          options: ['といっても', 'にもかかわらず', 'くせに', 'わりに'],
          correctAnswer: 'といっても',
          explanation: 'といっても dùng để đính chính mức độ thực tế sau khi nói điều gì đó nghe có vẻ lớn.',
        },
      ],
    },
  ],
  58: [
    {
      pattern: '〜きり / 〜っきり',
      meaningVi: 'Kể từ lần V đó cho đến nay vẫn chưa (không có lần tiếp theo)',
      structure: 'Vた / N + きり（っきり）',
      explanation:
        'Diễn tả kể từ một mốc hành động trong quá khứ (thường là Vた) thì không có diễn biến tiếp theo hoặc giữ nguyên trạng thái đến hiện tại. Cũng dùng sau danh từ số lượng để chỉ "chỉ có bấy nhiêu thôi".',
      examples: [
        { jp: '彼とは去年会ったきりで、その後連絡していない。', vi: 'Kể từ lần gặp anh ấy năm ngoái đến giờ vẫn chưa liên lạc lại.' },
        { jp: '二人きりでゆっくり話したいことがある。', vi: 'Có chuyện tôi muốn hai người mình nói chuyện riêng với nhau.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '祖父は一度寝込んだ（　）、起き上がれなくなってしまった。',
          options: ['きり', 'ほど', 'ばかり', 'だけでなく'],
          correctAnswer: 'きり',
          explanation: 'Vた + きり diễn tả kể từ lúc đó giữ nguyên tình trạng về sau.',
        },
      ],
    },
  ],
  59: [
    {
      pattern: '〜てあげる / 〜てさしあげる',
      meaningVi: 'Làm giúp ai đó (sắc thái lịch sự tăng dần với cấp trên/khách hàng)',
      structure: 'Vて + あげる / 差し上げる（さしあげる）',
      explanation:
        'Trong giao tiếp tiếng Nhật, không dùng 〜てあげる với cấp trên hoặc người lạ vì nghe thiếu khiêm tốn; khi thật sự cần bày tỏ ý giúp đỡ trang trọng dùng お/ご〜しましょうか hoặc khiêm nhường ngữ 〜てさしあげる (chủ yếu khi nói về người khác làm cho bậc trên).',
      examples: [
        { jp: '妹に日本の雑誌を買ってあげた。', vi: 'Tôi đã mua tặng em gái quyển tạp chí Nhật.' },
        { jp: '部長がお困りだったので、資料をコピーしてさしあげた。', vi: 'Thấy trưởng phòng đang lúng túng nên anh ấy đã photo tài liệu giúp ngài ấy.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '重い荷物を持っていたお年寄りのために、階段の下まで運んで（　）。',
          options: ['あげた', 'くださった', 'いただいた', 'くれた'],
          correctAnswer: 'あげた',
          explanation: 'Chủ ngữ là người nói làm giúp đối tượng khác nên dùng 〜てあげる.',
        },
      ],
    },
  ],
  60: [
    {
      pattern: '〜によると / 〜によれば',
      meaningVi: 'Theo như nguồn tin... (báo cáo, tin tức, lời kể)',
      structure: 'N（nguồn thông tin）+ によると / によれば',
      explanation:
        'Dẫn nguồn thông tin khách quan từ báo chí, điều tra, lời chuyên gia; vế sau thường kết thúc bằng 〜そうだ / 〜ということだ / 〜らしい.',
      examples: [
        { jp: '今朝の新聞によれば、来月から電気代が上がるそうだ。', vi: 'Theo tờ báo sáng nay thì nghe nói từ tháng sau tiền điện sẽ tăng.' },
        { jp: '調査によると、8割の社員が在宅勤務を希望しているという。', vi: 'Theo điều tra thì có thông tin 80% nhân viên mong muốn làm từ xa.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '駅員さんの話（　）、電車は10分後に復旧するそうだ。',
          options: ['によると', 'にとって', 'からこそ', 'に関して'],
          correctAnswer: 'によると',
          explanation: 'N + によると dùng để trích dẫn nguồn tin kết hợp với 〜そうだ ở cuối câu.',
        },
      ],
    },
  ],
};

