import { PhotoMemory, Letter, TulipSecret } from './types';

export const initialLetters: Letter[] = [
  {
    id: 'letter-1',
    title: 'Gửi người con gái anh thương',
    sender: 'Anh',
    recipient: 'Em',
    date: '22 Tháng Sáu, 2026',
    content: 'gửi em- ng con gái anh thương\n\n2 bức thư vừa rồi nó cũng không nỗi sến súa đâu em nhỉ? Anh sẽ dồn tất cả sự sến súa vào trong cnay nha nhee. Hì, em nì, lời đầu tiên anh muốn gửi đến em là lời cảm ơn. Anh cảm ơn em đã đến với cuộc đời anh, anh cảm ơn em đã mang đến những điều tốt đẹp nhất cho anh. Hơn nữa, cảm ơn em, cảm ơn em vì đã cho anh lớn, cho anh biết thế nào suy nghĩ cho 1 người, thế nào gọi là "yêu". Cảm ơn em vì đã đến với cuộc đời anh, em làm cho anh hạnh phúc lắmm, duii lắmmm, 1 ngày làm việc anh chỉ muốn buổi 2 đứa gọi điện kể nhau nghe chuyện vui chuyện buồn, đủ thứ trên đời, nghĩ lại thấy hồi đó dthg haaa.\n\nMà nói đi cũng phải nói lại, anh cảm thấy thật sự hối hận á, anh hối hận về việc làm của anh. Anh hối hận vì những quyết định thiếu suy nghĩ, những lời nói thiếu suy nghĩ của anh. Anh xin lỗi em vì tất cả\n\nHì, nói chung là anh thật sự cảm ơn ông trời, biết ơn ông trời vì anh gặp được em. Trên chặng đường sắp tới, anh không mong em phải thành tài rồi này kia đâu, hì hì cái đó ai cũng chúc hết ràu. Anh mong em sau này phải thật nhiều sức khoẻ nè, mong em thật bình an, thật sự phải bình an và hạnh phúc. Anh mong những điều tốt đẹp nhất, dịu dàng nhất sẽ đến với em. Đừng gục ngã nhé cô gái, anh thương em nhiều lắm, khó quá thì về đây anh lo.\n\nAnh thương em nhiều\nAnh yêu em\n"Gặp được nhau là khó lắm, nếu gặp được nhau xin hãy ở lại"',
  },
  {
    id: 'letter-2',
    title: 'Lời cảm ơn nhành hoa tri kỷ',
    sender: 'Hạ Vy',
    recipient: 'Bạn Thân của tớ',
    date: '15 Tháng Năm, 2026',
    content: 'Người ta thường ca ngợi tình yêu lãng mạn, nhưng tớ lại trân trọng nhành Tulip trắng giữa chúng ta - biểu tượng của sự thuần khiết, thấu cảm và một tình bạn vĩnh cửu.\n\nCảm ơn cậu vì đã luôn ở đó, lắng nghe tớ khóc, cười cùng tớ khi tớ kể những trò ngớ ngẩn, và là bến đỗ bình yên những khi tớ cảm thấy mỏi mệt với thế giới ngoài kia. Chúng mình không cần nói quá nhiều để thấu hiểu nhau, chỉ cần một cái gật đầu, một nụ cười là đủ.\n\nTớ mong rằng dù mai sau thế giới có đổi thay ra sao, chúng mình vẫn sẽ mãi giữ được ngọn lửa ấm áp này nhé!',
  },
  {
    id: 'letter-3',
    title: 'Lời nhắn gửi gửi tới chính mình',
    sender: 'Tulip Thầm Lặng',
    recipient: 'Chính tôi',
    date: '01 Tháng Giêng, 2026',
    content: 'Gửi bản thân thân mến, cậu đã vất vả nhiều rồi.\n\nNhư hoa Tulip cần sưởi qua những ngày đông buốt giá để bung nở rực rỡ nhất vào mùa xuân, cậu cũng đang tự tin bước qua những giông bão của cuộc đời để trưởng thành hơn.\n\nHãy nhớ rằng cậu là một bông hoa duy nhất, xinh đẹp và ngát hương theo cách riêng của mình. Đừng vội vã, đừng so sánh bản thân với bất kỳ ai khác. Hãy yêu lấy những vết sẹo, những ngày yếu lòng và kiên nhẫn đợi ngày bản thân tỏa sáng rực rỡ dưới ánh mặt trời nhé!',
  }
];

export const initialMemories: PhotoMemory[] = [
  {
    id: 'memo-1',
    url: 'src/images/anh1.jpg',
    caption: 'Đồng hoa Tulip đỏ rực nở rộ dưới nắng ban mai dịu ngọt.',
    date: '12-04-2026',
    location: 'Đà Lạt mộng mơ'
  },
  {
    id: 'memo-2',
    url: 'src/images/anh2.jpg',
    caption: 'Khoảnh khắc bàn tay nắm chặt ấm áp qua những ngày gió lạnh.',
    date: '24-12-2025',
    location: 'Góc phố thân quen'
  },
  {
    id: 'memo-3',
    url: 'src/images/anh3.jpg',
    caption: 'Ngắm hoàng hôn rạng rỡ nhuộm hồng cả một góc bờ biển thơ mộng.',
    date: '08-03-2026',
    location: 'Hoàng hôn Vũng Tàu'
  },
  {
    id: 'memo-4',
    url: 'src/images/anh4.jpg',
    caption: 'Chuyến hành trình leo núi, đứng giữa mây ngàn và hít thở tự do.',
    date: '30-04-2026',
    location: 'Đỉnh Fansipan vẫy gọi'
  },
  {
    id: 'memo-5',
    url: 'src/images/anh5.jpg',
    caption: 'Hai ly trà ấm, quyển sách dang dở và tiếng mưa rơi nhẹ ngoài ô cửa kính.',
    date: '18-05-2026',
    location: 'Tiệm Cà phê Cúc Họa Mi'
  }
];

export const tulipSecrets: TulipSecret[] = [
  {
    id: 'secret-1',
    color: 'red',
    message: 'Tớ thích cậu nhiều hơn cả những gì tớ có thể nói thành lời.',
    meaning: 'Tulip Đỏ đại diện cho "Tình yêu mãnh liệt, hoàn hảo và sự tin tưởng tuyệt đối".'
  },
  {
    id: 'secret-2',
    color: 'pink',
    message: 'Mong rằng mỗi sớm mai thức dậy, cậu thương luôn nở một nụ cười hạnh phúc.',
    meaning: 'Tulip Hồng tượng trưng cho "Sự quan tâm chăm sóc, tình cảm dịu dàng nâng niu".'
  },
  {
    id: 'secret-3',
    color: 'yellow',
    message: 'Nụ cười của cậu chính là tia nắng ấm áp xua tan đi mọi đám mây u ám trong tớ.',
    meaning: 'Tulip Vàng tượng trưng cho "Năng lượng tích cực, nụ cười rạng rỡ và sự ấm áp".'
  },
  {
    id: 'secret-4',
    color: 'white',
    message: 'Tình yêu tớ dành cho cậu nguyên vẹn, vô ngần và thanh khiết như thuở ban đầu.',
    meaning: 'Tulip Trắng gửi gắm tình cảm "Thuần khiết, trang trọng và lòng tôn kính chân thành".'
  },
  {
    id: 'secret-5',
    color: 'purple',
    message: 'Giữa hàng triệu người ngoài kia, tớ thật may mắn vì đã gặp được nhành hoa kiêu sa là cậu.',
    meaning: 'Tulip Tím đại diện cho "Tình yêu chung thủy, quý phái, kiêu sa và gắn kết bền lâu".'
  }
];
