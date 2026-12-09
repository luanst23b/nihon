import { ExerciseType } from '@prisma/client';
import type { GrammarSeedItem, VocabSeedItem } from './types';

export const EXTRA_FULL_N1_VOCAB: Record<number, VocabSeedItem[]> = {
  71: [
    { word: '矢継ぎ早', reading: 'やつぎばや', romaji: 'yatsugibaya', sinoVi: 'THỈ KẾ TẢO', meaningVi: 'Liên tiếp dồn dập (câu hỏi, biện pháp)', exampleJp: '記者から矢継ぎ早に質問が飛んだ。', exampleVi: 'Phóng viên tung ra hàng loạt câu hỏi dồn dập.' },
    { word: '刹那', reading: 'せつな', romaji: 'setsuna', sinoVi: 'SÁT NA', meaningVi: 'Khoảnh khắc chớp nhoáng', exampleJp: '雷が光った刹那、停電が起きた。', exampleVi: 'Tích tắc tia sét lóe lên, mất điện xảy ra.' },
    { word: '一気', reading: 'いっき', romaji: 'ikki', sinoVi: 'NHẤT KHÍ', meaningVi: 'Một hơi, một lèo dứt khoát', exampleJp: '書き上げるや否や、一気に読み返した。', exampleVi: 'Vừa viết xong phát là đọc lại một lèo luôn.' },
    { word: '途端', reading: 'とたん', romaji: 'totan', sinoVi: 'ĐỒ ĐOAN', meaningVi: 'Ngay vừa mới lúc', exampleJp: '油断したが最後、一瞬で逆転される。', exampleVi: 'Một khi lơ là thì thế là xong, sẽ bị lật ngược trong tích tắc.' },
    { word: '反芻', reading: 'はんすう', romaji: 'hansuu', sinoVi: 'PHẢN SÔ', meaningVi: 'Nghiền ngẫm lại nhiều lần', exampleJp: '師の言葉を何度も頭の中で反芻した。', exampleVi: 'Tôi nghiền ngẫm đi nghiền ngẫm lại lời thầy trong đầu.' },
    { word: '抜本的', reading: 'ばっぽんてき', romaji: 'bapponteki', sinoVi: 'BẠT BẢN ĐÍCH', meaningVi: 'Mang tính căn cơ, tận gốc rễ', exampleJp: '制度の抜本的な見直しが求められている。', exampleVi: 'Đang đòi hỏi phải rà soát thể chế từ gốc rễ.' },
    { word: '錯綜', reading: 'さくそう', romaji: 'sakusou', sinoVi: 'THÁC TÔNG', meaningVi: 'Đan xen rối rắm (thông tin)', exampleJp: '災害直後は真偽不明の情報が錯綜する。', exampleVi: 'Ngay sau thiên tai, thông tin thật giả lẫn lộn rối ren.' },
    { word: '頓挫', reading: 'とんざ', romaji: 'tonza', sinoVi: 'ĐỐN TỎA', meaningVi: 'Bế tắc, đổ vỡ giữa chừng', exampleJp: '資金難により大型開発が頓挫した。', exampleVi: 'Dự án lớn bị đình trệ đổ vỡ do khó khăn vốn.' },
    { word: '踏襲', reading: 'とうしゅう', romaji: 'toushuu', sinoVi: 'ĐẠP TẬP', meaningVi: 'Tiếp nối khuôn mẫu cũ', exampleJp: '前任者の路線をそのまま踏襲するわけではない。', exampleVi: 'Không phải cứ lặp nguyên đường lối người tiền nhiệm.' },
    { word: '示唆', reading: 'しさ', romaji: 'shisa', sinoVi: 'THỊ TOA', meaningVi: 'Gợi ý, ám chỉ sâu xa', exampleJp: 'その発言は今後の方向性を示唆している。', exampleVi: 'Phát biểu đó gợi mở định hướng tương lai.' },
  ],
  72: [
    { word: '名ばかり', reading: 'なばかり', romaji: 'nabakari', sinoVi: 'DANH', meaningVi: 'Chỉ có cái danh hão', exampleJp: '名ばかりの管理職にはなりたくない。', exampleVi: 'Tôi không muốn làm quản lý hữu danh vô thực.' },
    { word: '形骸化', reading: 'けいがいか', romaji: 'keigaika', sinoVi: 'HÌNH HÀI HÓA', meaningVi: 'Trở nên hình thức sáo rỗng', exampleJp: '会議が形骸化して本来の役割を失っている。', exampleVi: 'Cuộc họp trở nên hình thức sáo rỗng, mất vai trò vốn có.' },
    { word: '陳腐', reading: 'ちんぷ', romaji: 'chinpu', sinoVi: 'TRẦN HỦ', meaningVi: 'Cũ rích, sáo mòn', exampleJp: 'どれほど名作といえども時代とともに陳腐化することがある。', exampleVi: 'Dù là kiệt tác đi chăng nữa vẫn có lúc lỗi thời theo thời gian.' },
    { word: '屈服', reading: 'くっぷく', romaji: 'kuppuku', sinoVi: 'KHUẤT PHỤC', meaningVi: 'Khuất phục, đầu hàng', exampleJp: 'いかなる圧力にも屈服するつもりはない。', exampleVi: 'Tôi không hề có ý định khuất phục trước bất kỳ áp lực nào.' },
    { word: '甘んじる', reading: 'あまんじる', romaji: 'amanjiru', sinoVi: 'CAM', meaningVi: 'Cam chịu, bằng lòng với', exampleJp: '現状に甘んじていては進歩がない。', exampleVi: 'Nếu cứ cam chịu thực tại thì sẽ không thể tiến bộ.' },
    { word: '傲慢', reading: 'ごうまん', romaji: 'gouman', sinoVi: 'NGẠO MẠN', meaningVi: 'Kiêu ngạo, ngạo mạn', exampleJp: '成功といえども傲慢な態度は許されない。', exampleVi: 'Dù có thành công đi nữa thái độ ngạo mạn vẫn không thể chấp nhận.' },
    { word: '辛辣', reading: 'しんらつ', romaji: 'shinratsu', sinoVi: 'TÂN LẠT', meaningVi: 'Chua cay, sắc bén thẳng thắn', exampleJp: '批評家の辛辣な指摘が的を射ていた。', exampleVi: 'Nhận xét gay gắt của nhà phê bình trúng phóc vấn đề.' },
    { word: '頑な', reading: 'かたくな', romaji: 'katakuna', sinoVi: 'NGOAN', meaningVi: 'Cố chấp, khăng khăng', exampleJp: '彼は頑なに自分の誤りを認めようとしなかった。', exampleVi: 'Anh ta khăng khăng không chịu thừa nhận sai lầm.' },
    { word: '露呈', reading: 'ろてい', romaji: 'rotei', sinoVi: 'LỘ TRÌNH', meaningVi: 'Phơi bày lộ rõ (khuyết điểm)', exampleJp: '危機に直面して組織の弱点が露呈した。', exampleVi: 'Đối mặt khủng hoảng, điểm yếu tổ chức bị phơi bày.' },
    { word: '挽回', reading: 'ばんかい', romaji: 'bankai', sinoVi: 'VÃN HỒI', meaningVi: 'Vực dậy, gỡ gạc lại', exampleJp: '失われた信頼を挽回するには長い年月がかかる。', exampleVi: 'Để lấy lại niềm tin đã mất cần rất nhiều năm tháng.' },
  ],
  73: [
    { word: '禁じ得ない', reading: 'きんじえない', romaji: 'kinjienai', sinoVi: 'CẤM ĐẮC', meaningVi: 'Không kìm nén nổi (cảm xúc)', exampleJp: '被災地の現状を見て涙を禁じ得ない。', exampleVi: 'Nhìn hiện trạng vùng thiên tai mà không kìm được nước mắt.' },
    { word: '嘆息', reading: 'たんそく', romaji: 'tansoku', sinoVi: 'THÁN TỨC', meaningVi: 'Tiếng thở dài ngao ngán', exampleJp: 'あまりの理不尽さに深い嘆息が漏れた。', exampleVi: 'Trước sự vô lý tột độ, tiếng thở dài não nề bật ra.' },
    { word: '感銘', reading: 'かんめい', romaji: 'kanmei', sinoVi: 'CẢM MINH', meaningVi: 'Xúc động sâu sắc, khắc ghi', exampleJp: '彼の生き方は多くの人に感銘を与えずにはおかない。', exampleVi: 'Lối sống của anh ấy chắc chắn để lại cảm động sâu sắc.' },
    { word: '共鳴', reading: 'きょうめい', romaji: 'kyoumei', sinoVi: 'CỘNG MINH', meaningVi: 'Đồng cảm, cộng hưởng tư tưởng', exampleJp: '若い世代がその理念に強く共鳴した。', exampleVi: 'Thế hệ trẻ cộng hưởng mạnh mẽ với lý tưởng đó.' },
    { word: '払拭', reading: 'ふっしょく', romaji: 'fusshoku', sinoVi: 'PHẤT THỨC', meaningVi: 'Quét sạch, xóa tan (nghi ngờ)', exampleJp: '世間の不信感を払拭すべく説明会を開いた。', exampleVi: 'Mở buổi giải trình nhằm xóa tan sự ngờ vực của dư luận.' },
    { word: '根絶', reading: 'こんぜつ', romaji: 'konzetsu', sinoVi: 'CĂN TUYỆT', meaningVi: 'Diệt trừ tận gốc', exampleJp: '不正を根絶するため厳しい罰則を設けた。', exampleVi: 'Đặt ra hình phạt nghiêm khắc để nhổ tận gốc gian lận.' },
    { word: '抑制', reading: 'よくせい', romaji: 'yokusei', sinoVi: 'ỨC CHẾ', meaningVi: 'Kiềm chế, kiểm soát giảm bớt', exampleJp: '物価の高騰を抑制する政策が急務だ。', exampleVi: 'Chính sách kiềm chế giá cả leo thang là cấp bách.' },
    { word: '揺るがぬ', reading: 'ゆるがぬ', romaji: 'yuruganu', sinoVi: 'DAO', meaningVi: 'Vững như bàn thạch, không lay chuyển', exampleJp: '揺るがぬ信念を持ち続けることが大切だ。', exampleVi: 'Điều quan trọng là giữ vững niềm tin không lay chuyển.' },
    { word: '痛感', reading: 'つうかん', romaji: 'tsuukan', sinoVi: 'THỐNG CẢM', meaningVi: 'Cảm nhận sâu sắc đến nhói lòng', exampleJp: '自分の力不足を痛感せずにはいられなかった。', exampleVi: 'Không thể không cảm nhận sâu sắc sự thiếu sót của bản thân.' },
    { word: '追及', reading: 'ついきゅう', romaji: 'tsuikyuu', sinoVi: 'TRUY CẬP', meaningVi: 'Truy cứu đến cùng (trách nhiệm)', exampleJp: '責任の所在を厳しく追及すべきだ。', exampleVi: 'Cần truy cứu nghiêm khắc trách nhiệm thuộc về ai.' },
  ],
  74: [
    { word: '幕開け', reading: 'まくあけ', romaji: 'makuake', sinoVi: 'MẠC KHAI', meaningVi: 'Mở màn, khởi đầu kỷ nguyên mới', exampleJp: '東京公演を皮切りに全国ツアーが幕開けした。', exampleVi: 'Mở màn từ buổi diễn Tokyo, chuyến lưu diễn toàn quốc bắt đầu.' },
    { word: '勃発', reading: 'ぼっぱつ', romaji: 'boppatsu', sinoVi: 'BỘT PHÁT', meaningVi: 'Bùng phát (xung đột, dịch bệnh)', exampleJp: '紛争の勃発により現地からの撤退を余儀なくされた。', exampleVi: 'Do xung đột bùng phát nên buộc phải rút khỏi hiện trường.' },
    { word: '瓦解', reading: 'がかい', romaji: 'gakai', sinoVi: 'NGÕA GIẢI', meaningVi: 'Tan rã hoàn toàn (như ngói vỡ)', exampleJp: '内部の対立が深まり、ついに組織が瓦解に至った。', exampleVi: 'Mâu thuẫn nội bộ sâu sắc dẫn tới tổ chức sụp đổ.' },
    { word: '窮地', reading: 'きゅうち', romaji: 'kyuuchi', sinoVi: 'CÙNG ĐỊA', meaningVi: 'Bước đường cùng, thế kẹt', exampleJp: '予期せぬ倒産で会社は窮地に立たされた。', exampleVi: 'Vì phá sản bất ngờ mà công ty bị đẩy vào thế bí.' },
    { word: '岐路', reading: 'きろ', romaji: 'kiro', sinoVi: 'KỲ LỘ', meaningVi: 'Ngã ba đường, bước ngoặt lựa chọn', exampleJp: '事業を続けるか撤退するか、大きな岐路に立っている。', exampleVi: 'Đứng trước ngã rẽ lớn: tiếp tục kinh doanh hay rút lui.' },
    { word: '土壌', reading: 'どじょう', romaji: 'dojou', sinoVi: 'THỔ NHƯỠNG', meaningVi: 'Môi trường nuôi dưỡng, nền móng', exampleJp: '自由な発想を育む土壌があってこその革新だ。', exampleVi: 'Phải có môi trường nuôi dưỡng tư duy tự do mới có đổi mới.' },
    { word: '黎明期', reading: 'れいめいき', romaji: 'reimeiki', sinoVi: 'LÊ MINH KỲ', meaningVi: 'Thời kỳ bình minh, buổi sơ khai', exampleJp: 'インターネットの黎明期から活躍してきた技術者だ。', exampleVi: 'Đó là kỹ sư hoạt động từ buổi bình minh của Internet.' },
    { word: '刷新', reading: 'さっしん', romaji: 'sasshin', sinoVi: 'XOÁT TÂN', meaningVi: 'Đổi mới triệt để, làm mới hoàn toàn', exampleJp: '経営陣の刷新を余儀なくされる事態となった。', exampleVi: 'Rơi vào tình thế buộc phải thay mới toàn bộ ban lãnh đạo.' },
    { word: '先駆け', reading: 'さきがけ', romaji: 'sakigake', sinoVi: 'TIÊN KHU', meaningVi: 'Người đi đầu, tiên phong', exampleJp: 'その取り組みは業界改革の先駆けとなった。', exampleVi: 'Nỗ lực đó đã trở thành người tiên phong cải cách ngành.' },
    { word: '帰結', reading: 'きけつ', romaji: 'kiketsu', sinoVi: 'QUY KẾT', meaningVi: 'Kết cục tất yếu', exampleJp: '過度な競争がこの現状に至った必然の帰結だ。', exampleVi: 'Cạnh tranh thái quá là kết cục tất yếu dẫn tới hiện trạng này.' },
  ],
  75: [
    { word: '特筆', reading: 'とくひつ', romaji: 'tokuhitsu', sinoVi: 'ĐẶC BÚT', meaningVi: 'Đáng ghi nhận đặc biệt, nhấn mạnh', exampleJp: 'その業績は特筆に値する素晴らしいものだ。', exampleVi: 'Thành tích đó tuyệt vời đến mức đáng đặc biệt ghi nhận.' },
    { word: '賞賛', reading: 'しょうさん', romaji: 'shousan', sinoVi: 'THƯỞNG TÁN', meaningVi: 'Tán dương, ngợi khen hết lời', exampleJp: '勇気ある行動は万人の賞賛に値する。', exampleVi: 'Hành động dũng cảm đáng được mọi người tán dương.' },
    { word: '蔑視', reading: 'べっし', romaji: 'besshi', sinoVi: 'MIỆT THỊ', meaningVi: 'Khinh miệt, coi thường', exampleJp: '他者を蔑視するような言動は厳に慎むべきだ。', exampleVi: 'Phải nghiêm túc kiềm chế lời nói coi thường người khác.' },
    { word: '比類ない', reading: 'ひるいない', romaji: 'hiruinai', sinoVi: 'TỶ LOẠI VÔ', meaningVi: 'Vô song, không gì sánh bằng', exampleJp: 'その美術品は比類ない美しさを備えている。', exampleVi: 'Tác phẩm mỹ thuật đó sở hữu vẻ đẹp vô song.' },
    { word: '匹敵', reading: 'ひってき', romaji: 'hitteki', sinoVi: 'THẤT ĐỊCH', meaningVi: 'Sánh ngang, ngang tầm', exampleJp: 'あの選手の実力は世界王者にも匹敵し得る。', exampleVi: 'Thực lực tuyển thủ đó có thể sánh ngang nhà vô địch thế giới.' },
    { word: '微々たる', reading: 'びびたる', romaji: 'bibitaru', sinoVi: 'VI VI', meaningVi: 'Nhỏ bé không đáng kể', exampleJp: '全体の予算に比べれば微々たる金額に過ぎない。', exampleVi: 'So với tổng ngân sách thì chỉ là số tiền nhỏ bé chẳng đáng kể.' },
    { word: '拙劣', reading: 'せつれつ', romaji: 'setsuretsu', sinoVi: 'CHUYẾT LIỆT', meaningVi: 'Vụng về, kém cỏi', exampleJp: '拙劣な文章では読み手の心を動かすことはできない。', exampleVi: 'Câu văn vụng về thì không thể lay động lòng người đọc.' },
    { word: '卓越', reading: 'たくえつ', romaji: 'takuetsu', sinoVi: 'TRÁC VIỆT', meaningVi: 'Siêu việt, xuất sắc vượt trội', exampleJp: '卓越した指導力によってチームを勝利へ導いた。', exampleVi: 'Nhờ năng lực lãnh đạo xuất chúng đã dẫn dắt đội tới chiến thắng.' },
    { word: '相応', reading: 'そうおう', romaji: 'souou', sinoVi: 'TƯƠNG ỨNG', meaningVi: 'Tương xứng, phù hợp với tầm vóc', exampleJp: '地位に相応の責任を負う覚悟が問われる。', exampleVi: 'Thử thách bản lĩnh gánh vác trách nhiệm tương xứng địa vị.' },
    { word: '陳謝', reading: 'ちんしゃ', romaji: 'chinsha', sinoVi: 'TRẦN TẠ', meaningVi: 'Lời tạ lỗi chính thức', exampleJp: '不手際について深く陳謝する次第です。', exampleVi: 'Chúng tôi xin thành thật tạ lỗi sâu sắc về sơ suất này.' },
  ],
  76: [
    { word: '威厳', reading: 'いげん', romaji: 'igen', sinoVi: 'UY NGHIÊM', meaningVi: 'Sự uy nghiêm, phong thái', exampleJp: '長年の経験から生まれる威厳は一朝一夕には得られない。', exampleVi: 'Sự uy nghiêm sinh ra từ kinh nghiệm lâu năm không thể có trong ngày một ngày hai.' },
    { word: '名門', reading: 'めいもん', romaji: 'meimon', sinoVi: 'DANH MÔN', meaningVi: 'Danh môn, trường/dòng họ danh giá', exampleJp: '名門校ともあろうものが不祥事を隠蔽したのか。', exampleVi: 'Đường đường là trường danh giá mà lại che giấu bê bối sao.' },
    { word: '大義', reading: 'たいぎ', romaji: 'taigi', sinoVi: 'ĐẠI NGHĨA', meaningVi: 'Chính nghĩa, lẽ lớn', exampleJp: '人々の命を守るためとあれば危険を冒すことも厭わない。', exampleVi: 'Nếu là vì bảo vệ mạng sống con người thì sẵn sàng mạo hiểm.' },
    { word: '面目', reading: 'めんぼく', romaji: 'menboku', sinoVi: 'DIỆN MỤC', meaningVi: 'Thể diện, danh dự', exampleJp: '大舞台での勝利によってようやく面目を保った。', exampleVi: 'Nhờ chiến thắng ở sân khấu lớn mà giữ được thể diện.' },
    { word: '自負', reading: 'じふ', romaji: 'jifu', sinoVi: 'TỰ PHỤ', meaningVi: 'Lòng tự hào, tự tin chính đáng', exampleJp: 'この道のプロとしての自負があるからこそ手を抜かない。', exampleVi: 'Chính vì có lòng tự tôn nghề nghiệp nên tuyệt đối không làm qua loa.' },
    { word: '恩恵', reading: 'おんけい', romaji: 'onkei', sinoVi: 'ÂN HUỆ', meaningVi: 'Ân huệ, lợi ích được hưởng', exampleJp: '現代人は科学技術の恩恵を享受している。', exampleVi: 'Con người hiện đại đang thụ hưởng thành quả khoa học công nghệ.' },
    { word: '気概', reading: 'きがい', romaji: 'kigai', sinoVi: 'KHÍ KHÁI', meaningVi: 'Khí phách, bản lĩnh kiên cường', exampleJp: '若者ならではの気概を持って挑戦してほしい。', exampleVi: 'Mong bạn hãy thử thách với khí phách của tuổi trẻ.' },
    { word: '失態', reading: 'しったい', romaji: 'shittai', sinoVi: 'THẤT THÁI', meaningVi: 'Sai lầm đáng hổ thẹn, mất mặt', exampleJp: 'ベテランともあろう者が初歩的な失態を演じた。', exampleVi: 'Đến bậc kỳ cựu mà lại mắc sai lầm sơ đẳng mất mặt.' },
    { word: '配慮', reading: 'はいりょ', romaji: 'hairyo', sinoVi: 'PHỐI LỰ', meaningVi: 'Sự cân nhắc chu đáo', exampleJp: '高齢者への特別な配慮があればなお良い。', exampleVi: 'Nếu có sự quan tâm đặc biệt tới người cao tuổi thì càng tốt.' },
    { word: '本領', reading: 'ほんりょう', romaji: 'honryou', sinoVi: 'BẢN LĨNH', meaningVi: 'Sở trường thực sự, bản lĩnh vốn có', exampleJp: '困難な局面に立ってこそ本領が発揮される。', exampleVi: 'Chính lúc rơi vào tình huống khó khăn mới phát huy bản lĩnh thật.' },
  ],
  77: [
    { word: '如何', reading: 'いかん', romaji: 'ikan', sinoVi: 'NHƯ HÀ', meaningVi: 'Tình hình thế nào, tùy thuộc vào', exampleJp: '今後の交渉結果いかんによって方針が決まる。', exampleVi: 'Tùy thuộc vào kết quả đàm phán sắp tới mà phương hướng sẽ được quyết.' },
    { word: '徹頭徹尾', reading: 'てっとうてつび', romaji: 'tettoutetsubi', sinoVi: 'TRIỆT ĐẦU TRIỆT VĨ', meaningVi: 'Từ đầu đến cuối, triệt để hoàn toàn', exampleJp: '彼は徹頭徹尾自分の信念を貫き通した。', exampleVi: 'Anh ấy kiên định giữ vững niềm tin từ đầu tới cuối.' },
    { word: '一色', reading: 'いっしょく', romaji: 'isshoku', sinoVi: 'NHẤT SẮC', meaningVi: 'Phủ kín một màu, đồng loạt một xu hướng', exampleJp: '街はすっかりクリスマス一色に染まっている。', exampleVi: 'Đường phố phủ kín toàn bộ sắc màu Giáng sinh.' },
    { word: '偏向', reading: 'へんこう', romaji: 'henkou', sinoVi: 'THIÊN HƯỚNG', meaningVi: 'Sự thiên lệch, thiếu khách quan', exampleJp: 'その記事は特定の立場に偏るきらいがある。', exampleVi: 'Bài viết đó có xu hướng thiên lệch về một phía.' },
    { word: '極致', reading: 'きょくち', romaji: 'kyokuchi', sinoVi: 'CỰC TRÍ', meaningVi: 'Đỉnh cao tột bậc', exampleJp: '細部まで磨き上げた美の極致ともいえる建築だ。', exampleVi: 'Đây là công trình có thể coi là đỉnh cao tột bậc của cái đẹp.' },
    { word: '不遜', reading: 'ふそん', romaji: 'fuson', sinoVi: 'BẤT TỐN', meaningVi: 'Xấc xược, thiếu khiêm tốn', exampleJp: '目上の人に対する不遜な言動は感心できない。', exampleVi: 'Lời nói xấc xược với bậc trên thật khó chấp nhận.' },
    { word: '万全', reading: 'ばんぜん', romaji: 'banzen', sinoVi: 'VẠN TOÀN', meaningVi: 'Vạn toàn, hoàn hảo không sơ hở', exampleJp: '成否いかんにかかわらず万全の備えが必要だ。', exampleVi: 'Bất kể thành bại thế nào vẫn cần chuẩn bị chu toàn.' },
    { word: '煩雑', reading: 'はんざつ', romaji: 'hanzatsu', sinoVi: 'PHIỀN TẠP', meaningVi: 'Rườm rà, phức tạp gây phiền toái', exampleJp: '行政手続きが煩雑極まりないと批判されている。', exampleVi: 'Thủ tục hành chính bị phê bình là rườm rà tột độ.' },
    { word: '独善的', reading: 'どくぜんてき', romaji: 'dokuzenteki', sinoVi: 'ĐỘC THIỆN ĐÍCH', meaningVi: 'Độc đoán, tự cho mình luôn đúng', exampleJp: '独善的な判断に陥るきらいがあるのが欠点だ。', exampleVi: 'Nhược điểm là dễ sa vào phán đoán độc đoán chủ quan.' },
    { word: '簡潔', reading: 'かんけつ', romaji: 'kanketsu', sinoVi: 'GIẢN KHIẾT', meaningVi: 'Ngắn gọn súc tích', exampleJp: '要点を簡潔にまとめて報告してください。', exampleVi: 'Hãy tóm tắt ngắn gọn súc tích trọng tâm để báo cáo.' },
  ],
  78: [
    { word: '感無量', reading: 'かんむりょう', romaji: 'kanmuryou', sinoVi: 'CẢM VÔ LƯỢNG', meaningVi: 'Xúc động nghẹn ngào không nói nên lời', exampleJp: '十年越しの夢が叶い、感無量といったらない。', exampleVi: 'Ước mơ 10 năm thành hiện thực, xúc động nghẹn ngào không tả xiết.' },
    { word: '遺憾', reading: 'いかん', romaji: 'ikan', sinoVi: 'DI HÁM', meaningVi: 'Đáng tiếc sâu sắc (văn ngoại giao/hành chính)', exampleJp: '今回の不祥事は誠に遺憾に堪えない。', exampleVi: 'Vụ bê bối lần này thực sự vô cùng đáng tiếc.' },
    { word: '妥当', reading: 'だとう', romaji: 'datou', sinoVi: 'THỎA ĐƯƠNG', meaningVi: 'Hợp lý, thỏa đáng', exampleJp: 'これまでの経緯を考えれば、その処分は妥当だ。', exampleVi: 'Xét diễn biến từ trước đến nay thì mức xử lý đó thỏa đáng.' },
    { word: '非難', reading: 'ひなん', romaji: 'hinan', sinoVi: 'PHI NAN', meaningVi: 'Chỉ trích, lên án', exampleJp: '住民への説明を怠ったのは非難されてしかるべきだ。', exampleVi: 'Lơ là giải thích cho người dân đáng bị lên án.' },
    { word: '稚拙', reading: 'ちせつ', romaji: 'chisetsu', sinoVi: 'TRĨ CHUYẾT', meaningVi: 'Non nớt, ngây ngô thiếu chuyên nghiệp', exampleJp: 'プロと比べるべくもないほど稚拙な作品だ。', exampleVi: 'Tác phẩm còn non nớt đến mức chẳng thể sánh với chuyên nghiệp.' },
    { word: '称賛', reading: 'しょうさん', romaji: 'shousan', sinoVi: 'XƯNG TÁN', meaningVi: 'Ca ngợi, tán thưởng', exampleJp: '満点とまではいかないまでも十分に称賛できる。', exampleVi: 'Tuy chưa hẳn điểm tuyệt đối nhưng hoàn toàn đáng khen ngợi.' },
    { word: '慟哭', reading: 'どうこく', romaji: 'doukoku', sinoVi: 'ĐỘNG KHỐC', meaningVi: 'Khóc nức nở thảm thiết', exampleJp: '悲報を聞いた家族の嘆きは見るに堪えない。', exampleVi: 'Nỗi đau khóc than của gia đình khi nghe tin dữ thật không nỡ nhìn.' },
    { word: '敬服', reading: 'けいふく', romaji: 'keifuku', sinoVi: 'KÍNH PHỤC', meaningVi: 'Kính phục, khâm phục tận đáy lòng', exampleJp: '高齢になっても学び続ける姿勢には敬服する。', exampleVi: 'Tôi hết sức kính phục thái độ cao tuổi vẫn không ngừng học hỏi.' },
    { word: '惜別', reading: 'せきべつ', romaji: 'sekibetsu', sinoVi: 'TÍCH BIỆT', meaningVi: 'Lưu luyến lúc chia tay', exampleJp: '恩師との惜別の念は言い表しようがない。', exampleVi: 'Nỗi lưu luyến khi chia tay người thầy kính yêu khó diễn tả thành lời.' },
    { word: '毅然', reading: 'きぜん', romaji: 'kizen', sinoVi: 'NGHỊ NHIÊN', meaningVi: 'Kiên quyết, hiên ngang không nao núng', exampleJp: '不当な要求に対して毅然とした態度をとるべきだ。', exampleVi: 'Cần giữ thái độ kiên quyết trước những đòi hỏi phi lý.' },
  ],
  79: [
    { word: '相乗効果', reading: 'そうじょうこうか', romaji: 'soujoukouka', sinoVi: 'TƯƠNG THỪA HIỆU QUẢ', meaningVi: 'Hiệu ứng cộng hưởng', exampleJp: '伝統技術と最新AIとが相まって相乗効果を生んだ。', exampleVi: 'Kỹ thuật truyền thống kết hợp cùng AI hiện đại đã tạo hiệu ứng cộng hưởng.' },
    { word: '実情', reading: 'じつじょう', romaji: 'jitsujou', sinoVi: 'THỰC TÌNH', meaningVi: 'Tình hình thực tế tại hiện trường', exampleJp: '地域の実情に即した支援策が求められている。', exampleVi: 'Cần chính sách hỗ trợ sát với thực tế địa phương.' },
    { word: '口実', reading: 'こうじつ', romaji: 'koujitsu', sinoVi: 'KHẨU THỰC', meaningVi: 'Cái cớ, lý do ngụy biện', exampleJp: '研修にかこつけて観光ばかりしていた。', exampleVi: 'Lấy cớ đi tập huấn để toàn đi du lịch.' },
    { word: '批判', reading: 'ひはん', romaji: 'hihan', sinoVi: 'PHÊ PHÁN', meaningVi: 'Phê bình, chỉ trích', exampleJp: '周囲の批判をよそに彼女は研究を続けた。', exampleVi: 'Bỏ ngoài tai lời chỉ trích xung quanh, cô ấy tiếp tục nghiên cứu.' },
    { word: '逆境', reading: 'ぎゃっきょう', romaji: 'gyakkyou', sinoVi: 'NGHỊCH CẢNH', meaningVi: 'Nghịch cảnh, hoàn cảnh khó khăn', exampleJp: '厳しい逆境をものともせずに立ち上がった。', exampleVi: 'Không hề nao núng trước nghịch cảnh khắc nghiệt mà đứng dậy.' },
    { word: '乖離', reading: 'かいり', romaji: 'kairi', sinoVi: 'QUAI LY', meaningVi: 'Sự tách rời xa thực tế', exampleJp: '理想と現実の乖離をどう埋めるかが課題だ。', exampleVi: 'Làm sao thu hẹp khoảng cách giữa lý tưởng và thực tế là bài toán lớn.' },
    { word: '検証', reading: 'けんしょう', romaji: 'kenshou', sinoVi: 'KIỂM CHỨNG', meaningVi: 'Kiểm chứng, xác minh khoa học', exampleJp: '事実に即して冷静に検証する必要がある。', exampleVi: 'Cần bình tĩnh kiểm chứng sát theo sự thật.' },
    { word: '風潮', reading: 'ふうちょう', romaji: 'fuuchou', sinoVi: 'PHONG TRIỀU', meaningVi: 'Trào lưu, xu hướng xã hội', exampleJp: '効率ばかり重視する風潮に疑問を抱く人もいる。', exampleVi: 'Cũng có người nghi ngại trước trào lưu chỉ coi trọng hiệu suất.' },
    { word: '調和的', reading: 'ちょうわてき', romaji: 'chouwateki', sinoVi: 'ĐIỀU HÒA ĐÍCH', meaningVi: 'Mang tính hài hòa, nhịp nhàng', exampleJp: '自然の美しさと歴史的建造物が相まって調和的な景観を作る。', exampleVi: 'Vẻ đẹp thiên nhiên hòa quyện cùng kiến trúc lịch sử tạo cảnh quan hài hòa.' },
    { word: '突破口', reading: 'とっぱこう', romaji: 'toppakou', sinoVi: 'ĐỘT PHÁ KHẨU', meaningVi: 'Lối mở đột phá, bước ngoặt gỡ bế tắc', exampleJp: '地道な試行錯誤が突破口を開いた。', exampleVi: 'Quá trình thử nghiệm bền bỉ đã mở ra lối thoát đột phá.' },
  ],
  80: [
    { word: '規範', reading: 'きはん', romaji: 'kihan', sinoVi: 'QUY PHẠM', meaningVi: 'Quy phạm, chuẩn mực đạo đức/pháp luật', exampleJp: '社会規範を軽んじるべからざる態度が問われている。', exampleVi: 'Thái độ không được xem nhẹ chuẩn mực xã hội đang được đặt ra.' },
    { word: '本分', reading: 'ほんぶん', romaji: 'honbun', sinoVi: 'BẢN PHẬN', meaningVi: 'Bổn phận cốt lõi', exampleJp: '学生たるもの、学業という本分を忘れるべからず。', exampleVi: 'Đã là học sinh thì chớ quên bổn phận học tập.' },
    { word: '不正行為', reading: 'ふせいこうい', romaji: 'fuseikoui', sinoVi: 'BẤT CHÍNH HÀNH VI', meaningVi: 'Hành vi gian lận, sai trái', exampleJp: '研究倫理に反する不正行為は断じて許すまじきことだ。', exampleVi: 'Hành vi gian lận trái đạo đức nghiên cứu tuyệt đối không thể tha thứ.' },
    { word: '瞬時', reading: 'しゅんじ', romaji: 'shunji', sinoVi: 'THUẤN THỜI', meaningVi: 'Khoảnh khắc ngắn ngủi nhất', exampleJp: '一分一秒たりとも気を抜くことはできない。', exampleVi: 'Dù chỉ một phút một giây cũng không thể lơ là.' },
    { word: '使命', reading: 'しめい', romaji: 'shimei', sinoVi: 'SỨ MỆNH', meaningVi: 'Sứ mệnh cao cả', exampleJp: '歴史の真実を後世に伝えるべく調査を続けた。', exampleVi: 'Tiếp tục điều tra nhằm truyền lại sự thật lịch sử cho đời sau.' },
    { word: '栄誉', reading: 'えいよ', romaji: 'eiyo', sinoVi: 'VINH DỰ', meaningVi: 'Vinh dự lớn lao', exampleJp: '一族の栄誉を守らんがために全力を尽くした。', exampleVi: 'Dốc hết sức lực để bảo vệ vinh dự dòng tộc.' },
    { word: '不可欠', reading: 'ふかけつ', romaji: 'fukaketsu', sinoVi: 'BẤT KHẢ KHUYẾT', meaningVi: 'Không thể thiếu, tất yếu', exampleJp: '持続可能な社会の実現には国際協力が不可欠だ。', exampleVi: 'Để hiện thực hóa xã hội bền vững, hợp tác quốc tế là không thể thiếu.' },
    { word: '厳粛', reading: 'げんしゅく', romaji: 'genshuku', sinoVi: 'NGHIÊM TÚC', meaningVi: 'Trang nghiêm, tôn nghiêm', exampleJp: '厳粛な空気のもと、追悼式典が執り行われた。', exampleVi: 'Dưới bầu không khí trang nghiêm, lễ tưởng niệm đã được cử hành.' },
    { word: '継承', reading: 'けいしょう', romaji: 'keishou', sinoVi: 'KẾ THỪA', meaningVi: 'Kế thừa, truyền nối', exampleJp: '先人の知恵を次世代へ継承していく使命がある。', exampleVi: 'Chúng ta có sứ mệnh kế thừa trí tuệ tiền nhân sang thế hệ sau.' },
    { word: '総括', reading: 'そうかつ', romaji: 'soukatsu', sinoVi: 'TỔNG QUÁT', meaningVi: 'Tổng kết, đúc rút toàn diện', exampleJp: '80課にわたる学びの成果をここに総括する。', exampleVi: 'Tổng kết thành quả học tập xuyên suốt 80 bài học tại đây.' },
  ],
};

export const EXTRA_FULL_N1_GRAMMAR: Record<number, GrammarSeedItem[]> = {
  71: [
    {
      pattern: '〜たが最後（たがさいご）',
      meaningVi: 'Một khi đã lỡ làm V thì thế là xong (kết cục xấu không cứu vãn)',
      structure: 'Vた + が最後（たがさいご）',
      explanation:
        'Diễn tả chỉ cần hành động phía trước xảy ra dù một lần thì ngay lập tức dẫn tới hậu quả nghiêm trọng, không thể quay đầu lại được nữa (nghiện game, lộ bí mật, bị bắt thóp...).',
      examples: [
        { jp: 'このゲームは一度始めたが最後、朝までやめられない。', vi: 'Trò chơi này một khi đã bắt đầu thì thế là xong, không dứt ra được tới sáng.' },
        { jp: 'あの人に秘密を話したが最後、翌日には全員に知られてしまう。', vi: 'Một khi đã lỡ kể bí mật cho người đó thì ngay hôm sau cả nhà biết hết.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '彼は一度寝込んだ（　）、夕方まで絶対に起きない。',
          options: ['が最後', 'が早いか', 'なり', 'そばから'],
          correctAnswer: 'が最後',
          explanation: 'Vた + が最後 chỉ một khi đã rơi vào trạng thái đó thì chắc chắn không thể đảo ngược.',
        },
      ],
    },
  ],
  72: [
    {
      pattern: '〜にしたって / 〜にしろ',
      meaningVi: 'Ngay cả đối với X đi nữa / Dù là A hay B đi nữa',
      structure: 'N・V (thể thông thường) + にしたって / にしろ（〜にしろ〜にしろ）',
      explanation:
        'Dùng để đưa ra một trường hợp tiêu biểu hoặc hai khả năng đối lập để khẳng định nhận xét ở vế sau vẫn đúng trong mọi tình huống.',
      examples: [
        { jp: 'たとえ冗談にしたって、言っていいことと悪いことがある。', vi: 'Dẫu cho có là nói đùa đi nữa, cũng có điều nên nói và điều không nên nói.' },
        { jp: '賛成にしろ反対にしろ、まず自分の意見を言ってください。', vi: 'Dù đồng tình hay phản đối đi nữa, trước hết hãy nói quan điểm của bạn.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '行く（　）行かない（　）、早めに連絡してほしい。',
          options: ['にしろ / にしろ', 'とはいえ / とはいえ', 'ものの / ものの', 'ところで / ところで'],
          correctAnswer: 'にしろ / にしろ',
          explanation: '〜にしろ〜にしろ diễn tả "dù làm A hay làm B đi nữa".',
        },
      ],
    },
  ],
  73: [
    {
      pattern: '〜を禁じ得ない（をきんじえない）',
      meaningVi: 'Không thể kìm nén nổi (nước mắt, phẫn nộ, ngạc nhiên...)',
      structure: 'N（cảm xúc: 涙・驚き・怒り・同情）+ を禁じ得ない',
      explanation:
        'Mẫu văn chương – báo chí cấp N1 cực kỳ trang trọng, diễn tả một cảm xúc tự nhiên trào dâng khiến người viết/nói không sao kiềm chế được.',
      examples: [
        { jp: '彼の献身的な姿に敬意を禁じ得ない。', vi: 'Trước hình ảnh tận tụy của anh ấy, tôi không sao kìm được lòng kính trọng.' },
        { jp: '相次ぐ不正の発覚に強い憤りを禁じ得ない。', vi: 'Không kìm nén nổi sự phẫn nộ trước hàng loạt bê bối gian lận liên tiếp.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '罪のない人々が苦しむ姿を見て、同情（　）。',
          options: ['を禁じ得ない', 'ようがない', 'てやまない', 'ずにはおかない'],
          correctAnswer: 'を禁じ得ない',
          explanation: 'Danh từ chỉ cảm xúc (同情) + を禁じ得ない diễn tả "không sao kìm được lòng trắc ẩn".',
        },
      ],
    },
  ],
  74: [
    {
      pattern: '〜を皮切りに（して）（をかわきりに）',
      meaningVi: 'Lấy A làm phát súng mở màn để rồi lan rộng hàng loạt tiếp theo',
      structure: 'N + を皮切りに（して） / を皮切りとして',
      explanation:
        'Diễn tả sự kiện đầu tiên đóng vai trò mở màn, ngay sau đó kéo theo một chuỗi sự kiện cùng loại bùng nổ nối tiếp nhau.',
      examples: [
        { jp: '東京での展示会を皮切りに、全国10都市でイベントを開催する。', vi: 'Mở màn bằng triển lãm tại Tokyo, sự kiện sẽ được tổ chức tại 10 thành phố trên toàn quốc.' },
        { jp: 'そのヒット作を皮切りとして、同様の漫画が次々と生まれた。', vi: 'Bắt đầu từ tác phẩm ăn khách đó, hàng loạt bộ truyện tương tự lần lượt ra đời.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '大阪店（　）、年内に関西エリアへ5店舗を出店する予定だ。',
          options: ['を皮切りに', 'あっての', 'に至って', 'ともなると'],
          correctAnswer: 'を皮切りに',
          explanation: 'N + を皮切りに diễn tả điểm khởi phát mở đầu cho chuỗi sự kiện mở rộng tiếp nối.',
        },
      ],
    },
  ],
  75: [
    {
      pattern: '〜たり得る / 〜得ない（うる・えない）',
      meaningVi: 'Có đủ khả năng/tư cách V / Tuyệt đối không thể xảy ra',
      structure: 'Vます (bỏ ます) + 得る（うる・える） / 得ない（えない）',
      explanation:
        'Diễn tả khả năng mang tính lý thuyết hoặc bản chất trong văn nghị luận, khoa học. (Lưu ý đọc chia thể từ điển là うる hoặc える, còn thể quá khứ/phủ định luôn đọc えた / えない).',
      examples: [
        { jp: '現代の科学をもってしても、まだ予測し得ない現象がある。', vi: 'Ngay cả bằng khoa học hiện đại vẫn còn những hiện tượng không thể dự đoán nổi.' },
        { jp: 'その仮説は十分に検証の根拠たり得る。', vi: 'Giả thuyết đó hoàn toàn có thể đứng vững làm căn cứ kiểm chứng.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '人間の努力次第で、どんな奇跡も起こり（　）。',
          options: ['得る', 'に値する', 'に足る', 'ごとき'],
          correctAnswer: '得る',
          explanation: '起こり得る (り-stem + 得る) mang nghĩa "hoàn toàn có khả năng xảy ra".',
        },
      ],
    },
  ],
  76: [
    {
      pattern: '〜とあれば',
      meaningVi: 'Nếu quả thật vì lý do/hoàn cảnh đặc biệt X thì sẵn sàng làm gì cũng được',
      structure: 'Thể thông thường / N（bỏ だ）+ とあれば',
      explanation:
        'Nhấn mạnh một điều kiện đặc biệt có trọng lượng lớn (vì con cái, vì khách quý, vì đại cuộc) khiến chủ thể sẵn sàng làm bất cứ điều gì đáp ứng.',
      examples: [
        { jp: '子どもの将来のためとあれば、どんな苦労もいとわない。', vi: 'Nếu là vì tương lai của con cái thì vất vả thế nào tôi cũng không quản ngại.' },
        { jp: 'あの名作が再上映されるとあれば、見に行かないわけにはいかない。', vi: 'Hễ kiệt tác đó được công chiếu lại thì không thể không đi xem.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'お世話になった先生の頼み（　）、断ることはできない。',
          options: ['とあれば', 'ともあろう', 'ならまだしも', 'ばこそ'],
          correctAnswer: 'とあれば',
          explanation: 'N + とあれば = nếu đã là lời nhờ vả của thầy (tình huống đặc biệt quan trọng) thì không thể từ chối.',
        },
      ],
    },
  ],
  77: [
    {
      pattern: '〜いかん（で / によっては / にかかわらず）',
      meaningVi: 'Tùy thuộc vào (kết quả/thái độ) X mà quyết định · Bất kể X thế nào',
      structure: 'N（の）+ いかんによって（は） / いかんにかかわらず',
      explanation:
        'Mẫu ngữ pháp văn bản pháp quy & kinh tế N1 rất hay gặp:\n• 〜いかんによっては: Tùy thuộc vào yếu tố/kết quả ra sao mà biến đổi.\n• 〜いかんを問わず / 〜いかんにかかわらず: Bất kể yếu tố đó như thế nào.',
      examples: [
        { jp: '今後の交渉の結果いかんによっては、計画を中止せざるを得ない。', vi: 'Tùy vào kết quả đàm phán tới đây, có thể buộc phải hủy kế hoạch.' },
        { jp: '理由のいかんを問わず、無断欠勤は認められない。', vi: 'Bất kể lý do gì, việc nghỉ làm không phép đều không được chấp nhận.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '本人のやる気（　）では、短期間で大きな成長が見込める。',
          options: ['いかん', '極み', 'ずくめ', 'きらい'],
          correctAnswer: 'いかん',
          explanation: 'N + いかん（によっては / では）mang nghĩa "tùy thuộc vào N như thế nào".',
        },
      ],
    },
  ],
  78: [
    {
      pattern: '〜ないまでも',
      meaningVi: 'Tuy chưa đến mức V1 nhưng chí ít cũng đạt mức V2',
      structure: 'Vない (bỏ ない -> giữ ない) + までも',
      explanation:
        'Thừa nhận chưa đạt đến mức tối đa V1, nhưng khẳng định ít nhất cũng đạt được kết quả đáng kể V2 ở vế sau (vế sau thường đi với せめて / 少なくとも / 十分).',
      examples: [
        { jp: '毎日1時間とは言わないまでも、1日15分は日本語に触れたい。', vi: 'Dù không nói tới mỗi ngày 1 tiếng, nhưng ít nhất mỗi ngày tôi muốn tiếp xúc tiếng Nhật 15 phút.' },
        { jp: '優勝はできないまでも、ベスト4には入りたいと思っている。', vi: 'Tuy chưa chắc vô địch nhưng tôi mong chí ít cũng vào được bán kết.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '全員が賛成し（　）、大多数の合意は得られたと言える。',
          options: ['ないまでも', 'べくもない', 'に堪えない', 'といったらない'],
          correctAnswer: 'ないまでも',
          explanation: 'Vない + までも diễn tả "tuy chưa hẳn tất cả đều đồng ý, nhưng chí ít cũng được đa số tán thành".',
        },
      ],
    },
  ],
  79: [
    {
      pattern: '〜と相まって（とあいまって）',
      meaningVi: 'Kết hợp cộng hưởng cùng với X làm nảy sinh hiệu quả/tác động mạnh mẽ',
      structure: 'N + と相まって',
      explanation:
        'Diễn tả yếu tố A kết hợp nhịp nhàng hoặc cộng hưởng cùng yếu tố B khiến kết quả cuối cùng được nhân lên mạnh mẽ (rất phổ biến trong văn bình luận, du lịch, kinh tế N1).',
      examples: [
        { jp: '古い町並みと豊かな自然が相まって、独特の風情を醸し出している。', vi: 'Phố cổ hòa quyện cùng thiên nhiên trù phú đã tạo nên nét phong tình độc đáo.' },
        { jp: '経験豊富なメンバーの加入と相まって、開発スピードが格段に上がった。', vi: 'Cộng hưởng với sự gia nhập của thành viên giàu kinh nghiệm, tốc độ phát triển tăng vượt bậc.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: '円安の影響（　）、訪日観光客数が過去最高を記録した。',
          options: ['と相まって', 'に即して', 'にかこつけて', 'をよそに'],
          correctAnswer: 'と相まって',
          explanation: 'N + と相まって = kết hợp cộng hưởng cùng yếu tố N.',
        },
      ],
    },
  ],
  80: [
    {
      pattern: '〜べからず / 〜べからざる',
      meaningVi: 'Cấm không được V / Tuyệt đối không thể tha thứ (biển báo & văn ngôn)',
      structure: 'Vる + べからず（làm vị ngữ）｜ Vる + べからざる + N（làm định ngữ）',
      explanation:
        'Ngữ pháp cổ điển JLPT N1 mang tính răn đe, cấm đoán nghiêm khắc ("chớ có...", "không thể tha thứ"). (する thường gặp cả するべからず và すべからず).',
      examples: [
        { jp: '芝生に入るべからず。（立入禁止の立て札）', vi: 'Cấm giẫm lên bãi cỏ.' },
        { jp: '医療従事者として許すべからざる重大な過失だ。', vi: 'Là một người hành nghề y, đây là sai sót nghiêm trọng không thể dung thứ.' },
      ],
      exercises: [
        {
          type: ExerciseType.CHOICE,
          prompt: 'プロとして顧客を裏切るなど、ある（　）行為だ。',
          options: ['べからざる', 'べからず', 'まじき', 'たりとも'],
          correctAnswer: 'べからざる',
          explanation: 'Đứng trước danh từ (行為) dùng dạng định ngữ 〜べからざる (hành vi tuyệt đối không thể xảy ra).',
        },
      ],
    },
  ],
};

