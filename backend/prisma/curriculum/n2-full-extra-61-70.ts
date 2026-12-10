import { ExerciseType } from '@prisma/client';
import type { GrammarSeedItem, VocabSeedItem } from './types';

export const EXTRA_FULL_N2_VOCAB: Record<number, VocabSeedItem[]> = {
  61: [
    { word: '瞬間', reading: 'しゅんかん', romaji: 'shunkan', sinoVi: 'THUẤN GIAN', meaningVi: 'Khoảnh khắc, tích tắc', exampleJp: 'ドアを開けた瞬間、冷たい風が吹き込んだ。', exampleVi: 'Khoảnh khắc mở cửa, luồng gió lạnh ùa vào.' },
    { word: '矢先', reading: 'やさき', romaji: 'yasaki', sinoVi: 'THỈ TIÊN', meaningVi: 'Đúng ngay lúc sắp/vừa mới', exampleJp: '出かけようとした矢先に雨が降り出した。', exampleVi: 'Đúng ngay lúc định ra ngoài thì trời đổ mưa.' },
    { word: '直面', reading: 'ちょくめん', romaji: 'chokumen', sinoVi: 'TRỰC DIỆN', meaningVi: 'Đối mặt trực tiếp', exampleJp: '深刻な人手不足に直面している。', exampleVi: 'Đang đối mặt với tình trạng thiếu nhân lực trầm trọng.' },
    { word: '経過', reading: 'けいか', romaji: 'keika', sinoVi: 'KINH QUÁ', meaningVi: 'Diễn biến, thời gian trôi qua', exampleJp: '手術後の経過はきわめて良好です。', exampleVi: 'Diễn biến sau ca phẫu thuật vô cùng tốt đẹp.' },
    { word: '察する', reading: 'さっする', romaji: 'sassuru', sinoVi: 'SÁT', meaningVi: 'Đoán biết, cảm thông sâu sắc', exampleJp: '相手の表情から事情を察した。', exampleVi: 'Từ nét mặt đối phương mà tôi đoán biết được sự tình.' },
    { word: '急変', reading: 'きゅうへん', romaji: 'kyuuhen', sinoVi: 'CẤP BIẾN', meaningVi: 'Thay đổi đột ngột', exampleJp: '山の天気は急変しやすいので注意が必要だ。', exampleVi: 'Thời tiết trên núi dễ biến đổi đột ngột nên cần chú ý.' },
    { word: '中断', reading: 'ちゅうだん', romaji: 'chuudan', sinoVi: 'TRUNG ĐOẠN', meaningVi: 'Gián đoạn, tạm dừng giữa chừng', exampleJp: '停電のためシステム開発が中断した。', exampleVi: 'Việc phát triển hệ thống bị gián đoạn do mất điện.' },
    { word: '一変', reading: 'いっぺん', romaji: 'ippen', sinoVi: 'NHẤT BIẾN', meaningVi: 'Thay đổi hoàn toàn', exampleJp: 'そのニュースを聞いた途端、場の空気が一変した。', exampleVi: 'Vừa nghe tin đó xong, bầu không khí lập tức thay đổi hẳn.' },
    { word: '絶好', reading: 'ぜっこう', romaji: 'zekkou', sinoVi: 'TUYỆT HẢO', meaningVi: 'Tuyệt vời, lý tưởng nhất', exampleJp: '春は新しい挑戦を始める絶好の機会だ。', exampleVi: 'Mùa xuân là cơ hội tuyệt vời để bắt đầu thử thách mới.' },
    { word: '際限', reading: 'さいげん', romaji: 'saigen', sinoVi: 'TẾ HẠN', meaningVi: 'Giới hạn, điểm dừng', exampleJp: '欲望を追い求めると際限がない。', exampleVi: 'Nếu cứ chạy theo ham muốn thì sẽ không có điểm dừng.' },
  ],
  62: [
    { word: '事情通', reading: 'じじょうつう', romaji: 'jijoutsuu', sinoVi: 'SỰ TÌNH THÔNG', meaningVi: 'Người am hiểu nội tình', exampleJp: '彼は業界の事情通として知られている。', exampleVi: 'Anh ấy nổi tiếng là người am hiểu sâu trong ngành.' },
    { word: '事情説明', reading: 'じじょうせつめい', romaji: 'jijousetsumei', sinoVi: 'SỰ TÌNH THUYẾT MINH', meaningVi: 'Giải trình sự việc', exampleJp: '顧客に対し誠実な事情説明を行った。', exampleVi: 'Đã thực hiện giải trình thành khẩn với khách hàng.' },
    { word: '由来', reading: 'ゆらい', romaji: 'yurai', sinoVi: 'DO LAI', meaningVi: 'Nguồn gốc, xuất xứ', exampleJp: 'この地名は古い伝説に由来している。', exampleVi: 'Địa danh này bắt nguồn từ một truyền thuyết cổ.' },
    { word: '背景', reading: 'はいけい', romaji: 'haikei', sinoVi: 'BỐI CẢNH', meaningVi: 'Bối cảnh, hậu trường nguyên nhân', exampleJp: '事件の背景には複雑な経済問題がある。', exampleVi: 'Đằng sau sự việc có vấn đề kinh tế phức tạp.' },
    { word: '配慮', reading: 'はいりょ', romaji: 'hairyo', sinoVi: 'PHỐI LỰ', meaningVi: 'Sự cân nhắc, chu đáo để ý', exampleJp: '周囲への配慮が足りないと言われた。', exampleVi: 'Tôi bị nhắc là thiếu sự tinh tế quan tâm xung quanh.' },
    { word: '遠慮', reading: 'えんりょ', romaji: 'enryo', sinoVi: 'VIỄN LỰ', meaningVi: 'Ngần ngại, khách sáo / Tránh làm', exampleJp: '試験中につき私語はご遠慮ください。', exampleVi: 'Vì đang trong giờ thi, xin vui lòng không nói chuyện riêng.' },
    { word: '不備', reading: 'ふび', romaji: 'fubi', sinoVi: 'BẤT BỊ', meaningVi: 'Thiếu sót, chưa hoàn chỉnh', exampleJp: '提出書類に不備があったため再提出となった。', exampleVi: 'Do hồ sơ nộp có thiếu sót nên phải nộp lại.' },
    { word: '該当', reading: 'がいとう', romaji: 'gaitou', sinoVi: 'CAI ĐƯƠNG', meaningVi: 'Thuộc diện, tương ứng', exampleJp: '規定に該当する方は窓口までお越しください。', exampleVi: 'Những ai thuộc diện quy định vui lòng đến quầy hướng dẫn.' },
    { word: '困惑', reading: 'こんわく', romaji: 'konwaku', sinoVi: 'KHỐN HOẶC', meaningVi: 'Lúng túng, bối rối', exampleJp: '突然の仕様変更に現場は困惑している。', exampleVi: 'Nhân sự tại hiện trường đang lúng túng trước thay đổi đột ngột.' },
    { word: '誠意', reading: 'せいい', romaji: 'seii', sinoVi: 'THÀNH Ý', meaningVi: 'Thành ý, lòng chân thành', exampleJp: '誠意を持って対応する姿勢が信頼につながる。', exampleVi: 'Thái độ ứng xử bằng thành ý sẽ dẫn đến niềm tin.' },
  ],
  63: [
    { word: '条件付き', reading: 'じょうけんつき', romaji: 'joukentsuki', sinoVi: 'ĐIỀU KIỆN PHÓ', meaningVi: 'Có kèm điều kiện', exampleJp: 'その融資は条件付きで承認された。', exampleVi: 'Khoản vay đó đã được phê duyệt có điều kiện.' },
    { word: '前提', reading: 'ぜんてい', romaji: 'zentei', sinoVi: 'TIỀN ĐỀ', meaningVi: 'Tiền đề, điều kiện tiên quyết', exampleJp: '安全な運行を前提として計画を見直す。', exampleVi: 'Rà soát lại kế hoạch trên tiền đề vận hành an toàn.' },
    { word: '許可証', reading: 'きょかしょう', romaji: 'kyokashou', sinoVi: 'HỨA KHẢ CHỨNG', meaningVi: 'Giấy phép', exampleJp: '入館許可証がないと中には入れない。', exampleVi: 'Nếu không có thẻ phép ra vào thì không vào trong được.' },
    { word: '範囲内', reading: 'はんいない', romaji: 'haninai', sinoVi: 'PHẠM VI NỘI', meaningVi: 'Trong phạm vi', exampleJp: '予算の範囲内で最大限の効果を出す。', exampleVi: 'Tạo hiệu quả tối đa trong phạm vi ngân sách.' },
    { word: '義務', reading: 'ぎむ', romaji: 'gimu', sinoVi: 'NGHĨA VỤ', meaningVi: 'Nghĩa vụ, bổn phận', exampleJp: '国民には納税の義務が課されている。', exampleVi: 'Công dân có nghĩa vụ đóng thuế.' },
    { word: '権利', reading: 'けんり', romaji: 'kenri', sinoVi: 'QUYỀN LỢI', meaningVi: 'Quyền lợi, quyền hạn', exampleJp: '有給休暇を取得する権利を行使した。', exampleVi: 'Tôi đã thực hiện quyền nghỉ phép có lương.' },
    { word: '達成感', reading: 'たっせいかん', romaji: 'tasseikan', sinoVi: 'ĐẠT THÀNH CẢM', meaningVi: 'Cảm giác thành tựu', exampleJp: '難関資格を取ったときの達成感は格別だ。', exampleVi: 'Cảm giác thành tựu khi lấy được chứng chỉ khó thật đặc biệt.' },
    { word: '把握', reading: 'はあく', romaji: 'haaku', sinoVi: 'BẢ ÁC', meaningVi: 'Nắm bắt rõ', exampleJp: '現状を正確に把握しないことには対策が打てない。', exampleVi: 'Nếu không nắm bắt chính xác hiện trạng thì chưa thể đối phó.' },
    { word: '手配', reading: 'てはい', romaji: 'tehai', sinoVi: 'THỦ PHỐI', meaningVi: 'Sắp xếp, đặt trước, bố trí', exampleJp: '航空券とホテルの手配を済ませた。', exampleVi: 'Tôi đã lo xong việc đặt vé máy bay và khách sạn.' },
    { word: '承認', reading: 'しょうにん', romaji: 'shounin', sinoVi: 'THỪA NHẬN', meaningVi: 'Phê duyệt, chấp thuận', exampleJp: '上司の承認を得た上で発注を行う。', exampleVi: 'Sau khi có phê duyệt của cấp trên mới tiến hành đặt hàng.' },
  ],
  64: [
    { word: '利点', reading: 'りてん', romaji: 'riten', sinoVi: 'LỢI ĐIỂM', meaningVi: 'Ưu điểm, điểm lợi', exampleJp: '電子書籍には持ち運びしやすいという利点がある。', exampleVi: 'Sách điện tử có ưu điểm là dễ mang theo.' },
    { word: '欠如', reading: 'けつじょ', romaji: 'ketsujo', sinoVi: 'KHUYẾT NHƯ', meaningVi: 'Sự thiếu hụt, thiếu sót', exampleJp: '経験の欠如を熱意でカバーする。', exampleVi: 'Bù đắp sự thiếu hụt kinh nghiệm bằng nhiệt huyết.' },
    { word: '矛盾', reading: 'むじゅん', romaji: 'mujun', sinoVi: 'MÂU THUẪN', meaningVi: 'Mâu thuẫn', exampleJp: '彼の主張には明らかな矛盾がある。', exampleVi: 'Lập luận của anh ta có sự mâu thuẫn rõ rệt.' },
    { word: '格差', reading: 'かくさ', romaji: 'kakusa', sinoVi: 'CÁCH SAI', meaningVi: 'Sự chênh lệch, khoảng cách', exampleJp: '都市部と地方の所得格差が広がっている。', exampleVi: 'Khoảng cách thu nhập giữa thành thị và nông thôn đang giãn rộng.' },
    { word: '調和', reading: 'ちょうわ', romaji: 'chouwa', sinoVi: 'ĐIỀU HÒA', meaningVi: 'Sự hài hòa', exampleJp: '仕事と家庭の調和を保つのは容易ではない。', exampleVi: 'Giữ hài hòa giữa công việc và gia đình không hề dễ.' },
    { word: '妥協', reading: 'だきょう', romaji: 'dakyou', sinoVi: 'THỎA HIỆP', meaningVi: 'Thỏa hiệp, nhượng bộ', exampleJp: '品質に関しては一切妥協しない方針だ。', exampleVi: 'Về chất lượng, chủ trương là tuyệt đối không thỏa hiệp.' },
    { word: '対照的', reading: 'たいしょうてき', romaji: 'taishouteki', sinoVi: 'ĐỐI CHIẾU ĐÍCH', meaningVi: 'Tương phản, đối lập nhau', exampleJp: '姉と妹は性格が対照的だ。', exampleVi: 'Chị và em gái có tính cách hoàn toàn đối lập nhau.' },
    { word: '柔軟', reading: 'じゅうなん', romaji: 'juunan', sinoVi: 'NHU NHUYỄN', meaningVi: 'Linh hoạt, mềm dẻo', exampleJp: '変化の時代には柔軟な発想が求められる。', exampleVi: 'Trong thời đại biến đổi cần tư duy linh hoạt.' },
    { word: '頑固', reading: 'がんこ', romaji: 'ganko', sinoVi: 'NGOAN CỐ', meaningVi: 'Cứng đầu, bảo thủ', exampleJp: '彼は頑固な反面、仲間思いの優しい人だ。', exampleVi: 'Anh ấy tuy cứng đầu nhưng mặt khác lại rất thương bạn bè.' },
    { word: '両立', reading: 'りょうりつ', romaji: 'ryouritsu', sinoVi: 'LƯỠNG LẬP', meaningVi: 'Cân bằng song hành hai việc', exampleJp: '学業とアルバイトを両立させる。', exampleVi: 'Cân bằng song song giữa việc học và làm thêm.' },
  ],
  65: [
    { word: '基準', reading: 'きじゅん', romaji: 'kijun', sinoVi: 'CƠ CHUẨN', meaningVi: 'Tiêu chuẩn, chuẩn mực', exampleJp: '採用基準を明確にして公開した。', exampleVi: 'Đã làm rõ và công khai tiêu chuẩn tuyển dụng.' },
    { word: '根拠', reading: 'こんきょ', romaji: 'konkyo', sinoVi: 'CĂN CỨ', meaningVi: 'Căn cứ, bằng chứng', exampleJp: 'データに基づいた根拠を示す必要がある。', exampleVi: 'Cần đưa ra căn cứ dựa trên số liệu.' },
    { word: '見解', reading: 'けんかい', romaji: 'kenkai', sinoVi: 'KIẾN GIẢI', meaningVi: 'Quan điểm, cách lý giải chuyên môn', exampleJp: 'この法改正をめぐって専門家の見解が分かれた。', exampleVi: 'Ý kiến chuyên gia chia rẽ xoay quanh việc sửa đổi luật này.' },
    { word: '方針転換', reading: 'ほうしんてんかん', romaji: 'houshintenkan', sinoVi: 'PHƯƠNG CHÂM CHUYỂN HOÁN', meaningVi: 'Chuyển hướng chiến lược', exampleJp: '市場調査の結果をもとに方針転換を図った。', exampleVi: 'Dựa trên kết quả khảo sát thị trường để chuyển hướng chiến lược.' },
    { word: '対象', reading: 'たいしょう', romaji: 'taishou', sinoVi: 'ĐỐI TƯỢNG', meaningVi: 'Đối tượng mục tiêu', exampleJp: '年齢に応じて対象者をグループ分けする。', exampleVi: 'Phân nhóm đối tượng tùy theo độ tuổi.' },
    { word: '規模', reading: 'きぼ', romaji: 'kibo', sinoVi: 'QUY MÔ', meaningVi: 'Quy mô', exampleJp: '会社の規模に応じた福利厚生を整える。', exampleVi: 'Xây dựng phúc lợi phù hợp theo quy mô công ty.' },
    { word: '提案', reading: 'ていあん', romaji: 'teian', sinoVi: 'ĐỀ ÁN', meaningVi: 'Đề xuất, đề án', exampleJp: '顧客の要望をもとに新商品を提案した。', exampleVi: 'Đã đề xuất sản phẩm mới dựa trên yêu cầu khách hàng.' },
    { word: '統計', reading: 'とうけい', romaji: 'toukei', sinoVi: 'THỐNG KÊ', meaningVi: 'Thống kê, số liệu thống kê', exampleJp: '政府の統計に基づいてレポートを作成する。', exampleVi: 'Viết báo cáo dựa theo thống kê của chính phủ.' },
    { word: '議論', reading: 'ぎろん', romaji: 'giron', sinoVi: 'NGHỊ LUẬN', meaningVi: 'Thảo luận, tranh luận', exampleJp: '再開発をめぐって激しい議論が続いている。', exampleVi: 'Tranh luận gay gắt vẫn tiếp diễn xoay quanh dự án tái phát triển.' },
    { word: '実態', reading: 'じったい', romaji: 'jittai', sinoVi: 'THỰC THÁI', meaningVi: 'Thực trạng thực tế', exampleJp: '調査を通じて若者の労働実態が明らかになった。', exampleVi: 'Qua khảo sát, thực trạng lao động của giới trẻ đã sáng tỏ.' },
  ],
  66: [
    { word: '決断', reading: 'けつだん', romaji: 'ketsudan', sinoVi: 'QUYẾT ĐOÁN', meaningVi: 'Quyết đoán, đưa ra quyết định lớn', exampleJp: '苦しい状況の中で重大な決断を下した。', exampleVi: 'Trong hoàn cảnh khó khăn đã đưa ra quyết định trọng đại.' },
    { word: '躊躇', reading: 'ちゅうちょ', romaji: 'chuucho', sinoVi: 'TRÙ TRỪ', meaningVi: 'Do dự, chần chừ', exampleJp: 'リスクを考えると引き受けるのを躊躇してしまう。', exampleVi: 'Nghĩ tới rủi ro khiến tôi chần chừ nhận việc.' },
    { word: '拒否', reading: 'きょひ', romaji: 'kyohi', sinoVi: 'CỰ PHỦ', meaningVi: 'Từ chối, khước từ', exampleJp: '正当な理由なしに要求を拒否するわけにはいかない。', exampleVi: 'Không thể từ chối yêu cầu nếu không có lý do chính đáng.' },
    { word: '譲歩', reading: 'じょうほ', romaji: 'jouho', sinoVi: 'NHƯỢNG BỘ', meaningVi: 'Nhượng bộ trong đàm phán', exampleJp: '交渉をまとめるため一定の譲歩を余儀なくされた。', exampleVi: 'Để chốt đàm phán buộc phải nhượng bộ một phần.' },
    { word: '配慮不足', reading: 'はいりょぶそく', romaji: 'hairyobusoku', sinoVi: 'PHỐI LỰ BẤT TÚC', meaningVi: 'Thiếu sự cân nhắc chu đáo', exampleJp: '配慮不足により相手を傷つけかねない。', exampleVi: 'Thiếu tinh tế có thể làm tổn thương đối phương.' },
    { word: '覚悟', reading: 'かくご', romaji: 'kakugo', sinoVi: 'GIÁC NGỘ', meaningVi: 'Chuẩn bị tâm lý, quyết tâm đón nhận', exampleJp: '失敗するかもしれないが挑戦する覚悟を決めた。', exampleVi: 'Dù có thể thất bại nhưng tôi đã sẵn sàng tâm lý thử sức.' },
    { word: '思い切る', reading: 'おもいきる', romaji: 'omoikiru', sinoVi: 'TƯ THIẾT', meaningVi: 'Hạ quyết tâm dứt khoát', exampleJp: '思い切って転職に踏み切ることにした。', exampleVi: 'Tôi quyết định dứt khoát nhảy việc.' },
    { word: '耐え難い', reading: 'たえがたい', romaji: 'taegatai', sinoVi: 'NẠI NAN', meaningVi: 'Khó lòng chịu nổi', exampleJp: 'その無礼な態度には耐え難いものがある。', exampleVi: 'Thái độ vô lễ đó thật khó có thể chịu nổi.' },
    { word: '気兼ね', reading: 'きがね', romaji: 'kigane', sinoVi: 'KHÍ KIÊM', meaningVi: 'Ngại ngùng, e dè', exampleJp: '気兼ねなく何でも相談してくださいね。', exampleVi: 'Xin đừng ngại, cứ trao đổi bất cứ điều gì nhé.' },
    { word: '不本意', reading: 'ふほんい', romaji: 'fuhoni', sinoVi: 'BẤT BẢN Ý', meaningVi: 'Không như ý muốn, miễn cưỡng', exampleJp: '不本意ながら計画の延期を受け入れざるを得ない。', exampleVi: 'Dù không mong muốn nhưng đành phải chấp nhận hoãn kế hoạch.' },
  ],
  67: [
    { word: '代表格', reading: 'だいひょうかく', romaji: 'daihyoukaku', sinoVi: 'ĐẠI BIỂU CÁCH', meaningVi: 'Gương mặt / tác phẩm tiêu biểu', exampleJp: '彼をはじめとする若手作家が注目されている。', exampleVi: 'Các tác giả trẻ tiêu biểu như anh ấy đang được chú ý.' },
    { word: '対象外', reading: 'たいしょうがい', romaji: 'taishougai', sinoVi: 'ĐỐI TƯỢNG NGOẠI', meaningVi: 'Nằm ngoài đối tượng áp dụng', exampleJp: '一部商品は割引の対象外となっております。', exampleVi: 'Một số sản phẩm nằm ngoài diện giảm giá.' },
    { word: '国籍', reading: 'こくせき', romaji: 'kokuseki', sinoVi: 'QUỐC TỊCH', meaningVi: 'Quốc tịch', exampleJp: '年齢や国籍を問わず優秀な人材を募集する。', exampleVi: 'Tuyển nhân tài xuất sắc bất kể tuổi tác hay quốc tịch.' },
    { word: '年齢層', reading: 'ねんれいそう', romaji: 'nenreisou', sinoVi: 'NIÊN LINH TẦNG', meaningVi: 'Nhóm độ tuổi, phân khúc tuổi', exampleJp: 'この商品は幅広い年齢層に支持されている。', exampleVi: 'Sản phẩm này được đông đảo mọi lứa tuổi ủng hộ.' },
    { word: '例外', reading: 'れいがい', romaji: 'reigai', sinoVi: 'LỆ NGOẠI', meaningVi: 'Ngoại lệ', exampleJp: 'いかなる場合も例外は認めない。', exampleVi: 'Trong bất kỳ trường hợp nào cũng không công nhận ngoại lệ.' },
    { word: '一般市民', reading: 'いっぱんしみん', romaji: 'ippanshimin', sinoVi: 'NHẤT BAN THỊ DÂN', meaningVi: 'Người dân bình thường', exampleJp: '専門家のみならず一般市民も参加できるシンポジウムだ。', exampleVi: 'Đây là hội thảo không chỉ chuyên gia mà người dân cũng tham gia được.' },
    { word: '網羅', reading: 'もうら', romaji: 'moura', sinoVi: 'VÕNG LA', meaningVi: 'Bao quát toàn diện', exampleJp: 'この辞典はN2の重要語彙を網羅している。', exampleVi: 'Cuốn từ điển này bao quát toàn bộ từ vựng trọng tâm N2.' },
    { word: '平等', reading: 'びょうどう', romaji: 'byoudou', sinoVi: 'BÌNH ĐẲNG', meaningVi: 'Bình đẳng, công bằng', exampleJp: '性別に関わらず平等な機会が与えられるべきだ。', exampleVi: 'Bất kể giới tính nào cũng cần được trao cơ hội bình đẳng.' },
    { word: '多種多様', reading: 'たしゅたよう', romaji: 'tashutayou', sinoVi: 'ĐA CHỦNG ĐA DẠNG', meaningVi: 'Đa dạng phong phú nhiều chủng loại', exampleJp: '会場には多種多様な料理が並んでいた。', exampleVi: 'Tại hội trường bày biện vô số món ăn đa dạng.' },
    { word: '全般', reading: 'ぜんぱん', romaji: 'zenpan', sinoVi: 'TOÀN BAN', meaningVi: 'Nói chung, toàn bộ lĩnh vực', exampleJp: '日本の文化全般について研究している。', exampleVi: 'Tôi đang nghiên cứu về văn hóa Nhật Bản nói chung.' },
  ],
  68: [
    { word: '懸念', reading: 'けねん', romaji: 'kenen', sinoVi: 'HUYỀN NIỆM', meaningVi: 'Mối quan ngại, lo âu', exampleJp: '環境への悪影響が懸念されている。', exampleVi: 'Ảnh hưởng xấu tới môi trường đang bị quan ngại.' },
    { word: '深刻化', reading: 'しんこくか', romaji: 'shinkokuka', sinoVi: 'THÂM KHẮC HÓA', meaningVi: 'Trở nên trầm trọng hơn', exampleJp: '少子高齢化が年々深刻化する恐れがある。', exampleVi: 'Già hóa dân số có nguy cơ trầm trọng thêm từng năm.' },
    { word: '兆し', reading: 'きざし', romaji: 'kizashi', sinoVi: 'TRIỆU', meaningVi: 'Dấu hiệu, điềm báo', exampleJp: '景気回復の兆しが見え始めた。', exampleVi: 'Dấu hiệu phục hồi kinh tế bắt đầu ló dạng.' },
    { word: '推測', reading: 'すいそく', romaji: 'suisoku', sinoVi: 'SUY TRẮC', meaningVi: 'Suy đoán, phỏng đoán', exampleJp: '残された記録から当時の生活が推測できる。', exampleVi: 'Từ tư liệu còn lại có thể suy đoán cuộc sống thời đó.' },
    { word: '裏付け', reading: 'うらづけ', romaji: 'urazuke', sinoVi: 'LÝ PHÓ', meaningVi: 'Chứng cứ xác thực, bảo chứng', exampleJp: '確実な裏付けがないまま記事を出せない。', exampleVi: 'Chưa có chứng cứ xác thực thì không thể đăng bài báo.' },
    { word: '危機感', reading: 'ききかん', romaji: 'kikikan', sinoVi: 'NGUY CƠ CẢM', meaningVi: 'Cảm giác khủng hoảng, ý thức cảnh giác', exampleJp: '危機感を持って対策に取り組む必要がある。', exampleVi: 'Cần mang ý thức cảnh giác cao độ để xử lý vấn đề.' },
    { word: '回避', reading: 'かいひ', romaji: 'kaihi', sinoVi: 'HỒI TỊ', meaningVi: 'Tránh né, phòng tránh rủi ro', exampleJp: '最悪の事態を回避するために全力を尽くす。', exampleVi: 'Dốc toàn lực để phòng tránh tình huống tệ nhất.' },
    { word: '崩壊', reading: 'ほうかい', romaji: 'houkai', sinoVi: 'BĂNG HOẠI', meaningVi: 'Sụp đổ, tan rã', exampleJp: '長年の信頼関係が一瞬で崩壊する恐れがある。', exampleVi: 'Mối quan hệ tin cậy lâu năm có nguy cơ sụp đổ trong chớp mắt.' },
    { word: '明確', reading: 'めいかく', romaji: 'meikaku', sinoVi: 'MINH XÁC', meaningVi: 'Rõ ràng, minh bạch', exampleJp: '原因が明確になったのは彼の調査のおかげだ。', exampleVi: 'Nguyên nhân trở nên rõ ràng là nhờ điều tra của anh ấy.' },
    { word: '必然', reading: 'ひつぜん', romaji: 'hitsuzen', sinoVi: 'TẤT NHIÊN', meaningVi: 'Tất yếu, chắc chắn xảy ra', exampleJp: '努力を怠れば失敗するのは必然の結果だ。', exampleVi: 'Nếu lơ là cố gắng thì thất bại là kết quả tất yếu.' },
  ],
  69: [
    { word: '実力', reading: 'じつりょく', romaji: 'jitsuryoku', sinoVi: 'THỰC LỰC', meaningVi: 'Thực lực, năng lực thật sự', exampleJp: '今回の優勝は日々の実力の結果にほかならない。', exampleVi: 'Chức vô địch lần này không gì khác chính là kết quả thực lực hàng ngày.' },
    { word: '余裕', reading: 'よゆう', romaji: 'yoyuu', sinoVi: 'DƯ DỤ', meaningVi: 'Sự dư dả (thời gian, tiền bạc, tâm lý)', exampleJp: '忙しすぎて休むどころではない。', exampleVi: 'Bận tối mặt tối mũi, đừng nói chuyện nghỉ ngơi.' },
    { word: '水準', reading: 'すいじゅん', romaji: 'suijun', sinoVi: 'THỦY CHUẨN', meaningVi: 'Trình độ, mức chuẩn', exampleJp: 'この町の教育水準は非常に高い。', exampleVi: 'Mặt bằng giáo dục ở thành phố này rất cao.' },
    { word: '欠乏', reading: 'けつぼう', romaji: 'ketsubou', sinoVi: 'KHUYẾT PHẠP', meaningVi: 'Sự thiếu thốn trầm trọng', exampleJp: '災害時は水どころか食料すら欠乏しかねない。', exampleVi: 'Lúc thiên tai đừng nói nước mà ngay cả lương thực cũng dễ thiếu.' },
    { word: '本質', reading: 'ほんしつ', romaji: 'honshitsu', sinoVi: 'BẢN CHẤT', meaningVi: 'Bản chất cốt lõi', exampleJp: '表面的な現象だけでなく本質を見抜く力が必要だ。', exampleVi: 'Không chỉ nhìn bề mặt mà cần năng lực thấu hiểu bản chất.' },
    { word: '象徴', reading: 'しょうちょう', romaji: 'shouchou', sinoVi: 'TƯỢNG TRƯNG', meaningVi: 'Biểu tượng', exampleJp: '富士山は日本の美を象徴する山だ。', exampleVi: 'Núi Phú Sĩ là ngọn núi tượng trưng cho vẻ đẹp Nhật Bản.' },
    { word: '絶望', reading: 'ぜつぼう', romaji: 'zetsubou', sinoVi: 'TUYỆT VỌNG', meaningVi: 'Tuyệt vọng', exampleJp: '絶望的な状況でも諦めなかった。', exampleVi: 'Dù trong hoàn cảnh tuyệt vọng cũng không bỏ cuộc.' },
    { word: '極端', reading: 'きょくたん', romaji: 'kyokutan', sinoVi: 'CỰC ĐOAN', meaningVi: 'Cực đoan, thái quá', exampleJp: '極端な意見に偏らないように気をつける。', exampleVi: 'Chú ý không thiên lệch theo quan điểm cực đoan.' },
    { word: '飛躍', reading: 'ひやく', romaji: 'hiyaku', sinoVi: 'PHI DƯỢC', meaningVi: 'Bước nhảy vọt', exampleJp: 'AI技術の進歩により生産性が飛躍的に向上した。', exampleVi: 'Nhờ tiến bộ AI mà năng suất tăng vọt.' },
    { word: '誇り', reading: 'ほこり', romaji: 'hokori', sinoVi: 'KHOA', meaningVi: 'Niềm tự hào', exampleJp: '自国の伝統文化に深い誇りを持っている。', exampleVi: 'Tôi mang niềm tự hào sâu sắc về văn hóa truyền thống nước mình.' },
  ],
  70: [
    { word: '締結', reading: 'ていけつ', romaji: 'teiketsu', sinoVi: 'ĐẾ KẾT', meaningVi: 'Ký kết (hợp đồng, hiệp ước)', exampleJp: '両社は業務提携契約を正式に締結した。', exampleVi: 'Hai công ty đã chính thức ký kết hợp đồng hợp tác.' },
    { word: '交渉', reading: 'こうしょう', romaji: 'koushou', sinoVi: 'GIAO THIỆP', meaningVi: 'Đàm phán, thương lượng', exampleJp: '取引先との条件交渉がようやくまとまった。', exampleVi: 'Cuộc đàm phán điều kiện với đối tác cuối cùng cũng chốt xong.' },
    { word: '実績', reading: 'じっせき', romaji: 'jisseki', sinoVi: 'THỰC TÍCH', meaningVi: 'Thành tích thực tế, hồ sơ năng lực', exampleJp: 'これまでの実績を踏まえて新プロジェクトを任せた。', exampleVi: 'Dựa trên thành tích từ trước đến nay nên đã giao dự án mới.' },
    { word: '動向', reading: 'どうこう', romaji: 'doukou', sinoVi: 'ĐỘNG HƯỚNG', meaningVi: 'Xu hướng, động thái thị trường', exampleJp: '世界経済の動向を常に注視している。', exampleVi: 'Luôn theo sát động thái của kinh tế thế giới.' },
    { word: '改革', reading: 'かいかく', romaji: 'kaikaku', sinoVi: 'CẢI CÁCH', meaningVi: 'Cải cách, đổi mới toàn diện', exampleJp: '時代の変化に伴って働き方改革が進められた。', exampleVi: 'Cùng với thay đổi thời đại, cải cách cách thức làm việc được thúc đẩy.' },
    { word: '協力体制', reading: 'きょうりょくたいせい', romaji: 'kyouryokutaisei', sinoVi: 'HIỆP LỰC THỂ CHẾ', meaningVi: 'Cơ chế phối hợp', exampleJp: '緊急時に備え関係機関との協力体制を整える。', exampleVi: 'Thiết lập cơ chế phối hợp với các cơ quan liên quan để ứng phó khẩn cấp.' },
    { word: '円滑', reading: 'えんかつ', romaji: 'enkatsu', sinoVi: 'VIÊN HOẠT', meaningVi: 'Trôi chảy, suôn sẻ', exampleJp: '日頃の会話を通じて職場の連携が円滑になる。', exampleVi: 'Thông qua trò chuyện hàng ngày, phối hợp công sở trở nên trôi chảy.' },
    { word: '促進', reading: 'そくしん', romaji: 'sokushin', sinoVi: 'XÚC TIẾN', meaningVi: 'Thúc đẩy, xúc tiến', exampleJp: '地域活性化を促進する新たな政策が始まった。', exampleVi: 'Chính sách mới thúc đẩy kinh tế địa phương đã bắt đầu.' },
    { word: '見直し案', reading: 'みなおしあん', romaji: 'minaoshian', sinoVi: 'KIẾN TRỰC ÁN', meaningVi: 'Phương án điều chỉnh/rà soát', exampleJp: '現場の意見を踏まえた見直し案が提出された。', exampleVi: 'Phương án điều chỉnh dựa trên ý kiến thực địa đã được trình.' },
    { word: '展望', reading: 'てんぼう', romaji: 'tenbou', sinoVi: 'TRIỂN VỌNG', meaningVi: 'Viễn cảnh, tầm nhìn tương lai', exampleJp: '新社長は就任にあたって今後の展望を語った。', exampleVi: 'Tân chủ tịch nhân dịp nhậm chức đã chia sẻ tầm nhìn tương lai.' },
  ],
};

export const EXTRA_FULL_N2_GRAMMAR: Record<number, GrammarSeedItem[]> = {
  61: [
    {
      pattern: '〜たびに / 〜て以来（ていらい）',
      meaningVi: 'Mỗi lần V lại... / Kể từ sau khi V đến nay (chuỗi thời gian N2)',
      structure: 'Vる・Nの + たびに  |  Vて + 以来',
      explanation:
        'Thuộc nhóm cấu trúc thời gian N2 (tách bạch với 〜に際して ở Bài 70): 〜たびに diễn tả sự việc lặp lại cứ mỗi lần V1/N lại kéo theo V2; còn 〜て以来 nhấn mạnh một trạng thái kéo dài liên tục kể từ bước ngoặt Vて trong quá khứ đến hiện tại.',
      examples: [
        { jp: 'この曲を聞くたびに、日本へ留学した頃を思い出す。', vi: 'Mỗi lần nghe bản nhạc này, tôi lại nhớ về hồi du học ở Nhật.' },
        { jp: '先月引っ越して以来、通勤がとても楽になった。', vi: 'Kể từ sau khi chuyển nhà tháng trước đến nay, việc đi làm trở nên nhẹ nhàng hẳn.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'この写真を見る（　）、みんなで旅行した楽しい思い出がよみがえる。',
          options: ['たびに', 'とたんに', '最中に', 'うちに'],
          correctAnswer: 'たびに',
          explanation: '〜たびに diễn tả "hễ mỗi lần làm V1 lại nhớ/xảy ra V2".',
        },
      ],
    },
  ],
  62: [
    {
      pattern: '〜あまり / 〜のあまり',
      meaningVi: 'Vì quá mức V/A/N nên dẫn đến hệ quả ngoài ý muốn',
      structure: 'Vる・Vた / Aな + な / Nの + あまり（に）',
      explanation:
        'Diễn tả trạng thái tâm lý hoặc cảm xúc dâng lên quá độ (lo lắng quá, vui quá, hồi hộp quá) dẫn đến hành động hoặc kết quả tiêu cực/khác thường ở vế sau.',
      examples: [
        { jp: '緊張のあまり、スピーチの内容を忘れてしまった。', vi: 'Vì quá hồi hộp nên tôi quên sạch nội dung bài phát biểu.' },
        { jp: '合格を喜ぶあまり、大声で叫んでしまった。', vi: 'Vì vui mừng quá độ trước kết quả đỗ nên tôi lỡ hét toáng lên.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '試験の結果が心配（　）、夜も眠れなかった。',
          options: ['のあまり', 'につき', 'ゆえに', 'ことから'],
          correctAnswer: 'のあまり',
          explanation: 'Danh từ / Danh tính từ cảm xúc (心配) kết hợp のあまり để chỉ "vì quá lo lắng nên...".',
        },
      ],
    },
  ],
  63: [
    {
      pattern: '〜てからでないと / 〜てからでなければ',
      meaningVi: 'Nếu không V trước thì không thể (làm vế sau)',
      structure: 'Vて + からでないと / からでなければ + (phủ định)',
      explanation:
        'Nhấn mạnh thứ tự điều kiện tiên quyết: bước V1 bắt buộc phải hoàn thành trước thì mới có thể thực hiện hoặc đánh giá việc V2.',
      examples: [
        { jp: '現場を見てからでないと、正確な判断は下せない。', vi: 'Nếu chưa tận mắt xem hiện trường thì không thể đưa ra phán đoán chính xác.' },
        { jp: '契約内容をよく読んでからでなければサインしない方がいい。', vi: 'Nếu chưa đọc kỹ nội dung hợp đồng thì không nên ký.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '実物を手に取って見て（　）、買うかどうか決められない。',
          options: ['からでないと', '限り', '上で', '次第'],
          correctAnswer: 'からでないと',
          explanation: 'Vて + からでないと luôn đi với vế sau mang ý nghĩa chưa thể / không thể.',
        },
      ],
    },
  ],
  64: [
    {
      pattern: '〜にしては',
      meaningVi: 'So với (tiêu chuẩn/tư cách/kỳ vọng) thì lại khác hẳn',
      structure: 'V・A・N (thể thông thường; Aな/N bỏ だ) + にしては',
      explanation:
        'So sánh thực tế khách quan với mức chuẩn vốn có (trình độ, tuổi tác, giá cả...) để bày tỏ ngạc nhiên. Khác với わりに: にしては nhấn mạnh vào tư cách/danh nghĩa tiêu chuẩn.',
      examples: [
        { jp: '日本に来て3か月にしては、日本語がとても上手ですね。', vi: 'So với việc mới sang Nhật 3 tháng thì tiếng Nhật của bạn giỏi thật đấy.' },
        { jp: '一流ホテルの料理にしては、サービスが少し物足りない。', vi: 'So với danh nghĩa ẩm thực khách sạn hạng nhất thì dịch vụ hơi thiếu chút gì đó.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '初心者（　）、かなりレベルの高い作品だ。',
          options: ['にしては', '反面', '一方で', 'ながら'],
          correctAnswer: 'にしては',
          explanation: 'N + にしては diễn tả thực tế vượt khỏi kỳ vọng đối với tiêu chuẩn N đó.',
        },
      ],
    },
  ],
  65: [
    {
      pattern: '〜にかけては / 〜にわたって',
      meaningVi: 'Riêng về lĩnh vực X thì vô đối / Kéo dài xuyên suốt phạm vi Y',
      structure: 'N + にかけては（năng lực）｜ N（thời gian/không gian）+ にわたって',
      explanation:
        'Cặp giới từ N2 hay thi:\n• 〜にかけては: Khen ngợi năng lực nổi trội riêng ở một lĩnh vực chuyên môn.\n• 〜にわたって: Diễn tả quy mô, phạm vi rộng lớn (suốt 3 ngày, trên toàn khu vực...).',
      examples: [
        { jp: '料理の腕にかけては、母にかなう人はいない。', vi: 'Riêng về tài nấu nướng thì chẳng ai bì kịp mẹ tôi.' },
        { jp: '会議は3日間にわたって熱心に行われた。', vi: 'Hội nghị đã diễn ra sôi nổi suốt 3 ngày liền.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '英語の翻訳（　）、彼の右に出る者は社内にいない。',
          options: ['にかけては', 'にわたって', 'をもとに', 'に応じて'],
          correctAnswer: 'にかけては',
          explanation: 'Dùng 〜にかけては để nhấn mạnh ưu thế vượt trội trong một lĩnh vực cụ thể.',
        },
      ],
    },
  ],
  66: [
    {
      pattern: '〜かねる',
      meaningVi: 'Khó lòng làm được / Xin phép từ chối khéo (kinh doanh N2)',
      structure: 'Vます (bỏ ます) + かねる',
      explanation:
        'Diễn tả người nói rất muốn hỗ trợ nhưng vì quy định, đạo lý hoặc hoàn cảnh bất khả kháng nên khó lòng đáp ứng (dùng rất nhiều khi từ chối lịch sự với khách hàng). Khác với 〜かねない ("có nguy cơ xảy ra chuyện xấu").',
      examples: [
        { jp: '申し訳ございませんが、個人情報のためお答えしかねます。', vi: 'Thành thật xin lỗi, vì là thông tin cá nhân nên tôi khó lòng trả lời được ạ.' },
        { jp: 'そのような無謀な提案には賛成しかねる。', vi: 'Tôi khó mà đồng tình với đề xuất liều lĩnh như vậy.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '恐れ入りますが、締切後の変更はお受け（　）。',
          options: ['いたしかねます', 'しかねません', 'ざるを得ません', 'わけにはいきません'],
          correctAnswer: 'いたしかねます',
          explanation: 'いたしかねます = làm không nổi / khó lòng tiếp nhận (từ chối trang trọng với khách hàng).',
        },
      ],
    },
  ],
  67: [
    {
      pattern: '〜のみならず',
      meaningVi: 'Không chỉ riêng A mà còn cả B (văn viết trang trọng N2)',
      structure: 'Thể thông thường (Aな giữ だ/である, N giữ không cần だ) + のみならず',
      explanation:
        'Tương đương văn viết trang trọng của 〜だけでなく / 〜ばかりでなく. Thường đi cùng 〜も hoặc 〜までも ở vế sau.',
      examples: [
        { jp: 'この映画は国内のみならず海外でも高く評価された。', vi: 'Bộ phim này không chỉ trong nước mà ở nước ngoài cũng được đánh giá cao.' },
        { jp: '物価の上昇は食品のみならず日用品にも及んでいる。', vi: 'Việc tăng giá không chỉ dừng ở thực phẩm mà lan sang cả nhu yếu phẩm.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '彼は研究実績（　）、後進の指導力にも優れている。',
          options: ['のみならず', 'をはじめ', 'を問わず', 'に限らず'],
          correctAnswer: 'のみならず',
          explanation: '〜のみならず nghĩa là "không chỉ... mà còn..." dùng trong văn phong học thuật/báo chí.',
        },
      ],
    },
  ],
  68: [
    {
      pattern: '〜に決まっている',
      meaningVi: 'Chắc chắn 100% là như thế (phán đoán chủ quan mạnh)',
      structure: 'Thể thông thường（Aな・N bỏ だ）+ に決まっている',
      explanation:
        'Diễn tả sự quả quyết chủ quan mạnh mẽ của người nói: "rành rành ra đấy, kiểu gì cũng thế thôi". Khác với 〜に相違ない mang sắc thái văn viết khách quan.',
      examples: [
        { jp: '毎日あんなに練習しているんだから、合格するに決まっている。', vi: 'Ngày nào cũng luyện tập thế kia thì kiểu gì chẳng đỗ.' },
        { jp: '準備もせずに発表すれば失敗するに決まっている。', vi: 'Không chuẩn bị gì mà lên thuyết trình thì chắc chắn thất bại.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '嘘をつけばあとでバレる（　）。',
          options: ['に決まっている', '恐れがある', 'まい', 'わけがない'],
          correctAnswer: 'に決まっている',
          explanation: 'Chủ quan khẳng định kết quả tất yếu là V: Vる + に決まっている.',
        },
      ],
    },
  ],
  69: [
    {
      pattern: '〜どころか',
      meaningVi: 'Đừng nói là A, thực tế còn đi xa hơn / ngược hẳn sang B',
      structure: 'V・A・N（Aな/N bỏ だ）+ どころか',
      explanation:
        'Bác bỏ mức độ ở A để nhấn mạnh thực tế còn tệ hơn hoặc vượt xa hơn thế nữa (vd: "đừng nói là cảm ơn, đến xin lỗi nó cũng chẳng thèm nói" hoặc "đừng nói giảm, nó còn tăng gấp đôi").',
      examples: [
        { jp: '漢字どころか、まだカタカナさえ十分に書けない。', vi: 'Đừng nói chữ Hán, ngay cả Katakana còn chưa viết thạo.' },
        { jp: 'ボーナスが増えるどころか、今年はカットされてしまった。', vi: 'Đừng nói tăng thưởng, năm nay còn bị cắt giảm mất rồi.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '雨が止む（　）、ますます激しく降ってきた。',
          options: ['どころか', 'にほかならない', 'ばかりか', 'はおろか'],
          correctAnswer: 'どころか',
          explanation: 'Trạng thái đi ngược hẳn mong đợi (không ngớt mà còn nặng hạt hơn) dùng どころか.',
        },
      ],
    },
  ],
  70: [
    {
      pattern: '〜を通じて / 〜を通して',
      meaningVi: 'Thông qua (phương tiện/người trung gian) · Xuyên suốt (thời gian)',
      structure: 'N + を通じて / を通して',
      explanation:
        'Có hai cách dùng N2:\n(1) Thông qua cầu nối (bạn bè, kinh nghiệm, internet) để làm/biết điều gì.\n(2) Xuyên suốt cả một khoảng thời gian (一年を通じて = quanh năm).',
      examples: [
        { jp: 'アルバイトの経験を通して社会のルールを学んだ。', vi: 'Thông qua kinh nghiệm làm thêm tôi đã học được quy tắc xã hội.' },
        { jp: 'この地域は一年を通じて温暖な気候だ。', vi: 'Vùng này khí hậu ôn hòa xuyên suốt cả năm.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '共通の趣味（　）、たくさんの友人ができた。',
          options: ['を通じて', 'に際して', 'にあたって', 'に伴って'],
          correctAnswer: 'を通じて',
          explanation: 'N + を通じて diễn tả cầu nối trung gian dẫn tới kết quả tốt đẹp.',
        },
      ],
    },
  ],
};
