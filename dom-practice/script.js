const reels = [
  {
    isMuted: true,
    username: "nayan_dev",
    likeCount: 12500,
    isLiked: true,
    commentCount: 342,
    caption: "Backing something amazing with oven 🚀",
    video: "./video/new1.mp4",
    userProfile: "https://i.pravatar.cc/150?img=12",
    shareCount: 128,
    isFollowed: true,
  },
  {
    isMuted: true,
    username: "travel_diaries",
    likeCount: 28400,
    isLiked: false,
    commentCount: 567,
    caption: "Somewhere between mountains and dreams 🏔️",
    video: "./video/new2.mp4",
    userProfile: "https://i.pravatar.cc/150?img=47",
    shareCount: 890,
    isFollowed: false,
  },
  {
    isMuted: true,
    username: "foodie_life",
    likeCount: 8900,
    isLiked: true,
    commentCount: 214,
    caption: "Good food, good mood! 🍕❤️",
    video: "./video/new3.mp4",
    userProfile: "https://i.pravatar.cc/150?img=32",
    shareCount: 156,
    isFollowed: true,
  },
  {
    isMuted: true,
    username: "code_with_raj",
    likeCount: 15600,
    isLiked: false,
    commentCount: 421,
    caption: "Never stop learning. Every line of code matters! 💻",
    video: "./video/new4.mp4",
    userProfile: "https://i.pravatar.cc/150?img=11",
    shareCount: 320,
    isFollowed: true,
  },
  {
    isMuted: true,
    username: "fitness_freak",
    likeCount: 45200,
    isLiked: true,
    commentCount: 1205,
    caption: "Discipline beats motivation. Keep pushing! 💪",
    video: "./video/new5.mp4",
    userProfile: "https://i.pravatar.cc/150?img=68",
    shareCount: 2400,
    isFollowed: false,
  },
  {
    isMuted: true,
    username: "nature_vibes",
    likeCount: 19800,
    isLiked: false,
    commentCount: 389,
    caption: "Nature is the best kind of therapy 🌿",
    video: "./video/new6.mp4",
    userProfile: "https://i.pravatar.cc/150?img=44",
    shareCount: 675,
    isFollowed: true,
  },
  {
    isMuted: true,
    username: "fashion_world",
    likeCount: 32100,
    isLiked: true,
    commentCount: 876,
    caption: "Style is a way to express yourself ✨",
    video: "./video/new7.mp4",
    userProfile: "https://i.pravatar.cc/150?img=49",
    shareCount: 1100,
    isFollowed: false,
  },
  {
    isMuted: true,
    username: "daily_motivation",
    likeCount: 6700,
    isLiked: false,
    commentCount: 178,
    caption: "Your only competition is who you were yesterday 🔥",
    video: "./video/new8.mp4",
    userProfile: "https://i.pravatar.cc/150?img=15",
    shareCount: 95,
    isFollowed: true,
  },
  {
    isMuted: true,
    username: "photography_hub",
    likeCount: 21300,
    isLiked: true,
    commentCount: 512,
    caption: "Capturing moments that last forever 📸",
    video: "./video/new9.mp4",
    userProfile: "https://i.pravatar.cc/150?img=53",
    shareCount: 430,
    isFollowed: false,
  },
  {
    isMuted: true,
    username: "music_lover",
    likeCount: 38900,
    isLiked: false,
    commentCount: 943,
    caption: "Music speaks when words can't explain 🎶",
    video: "./video/new10.mp4",
    userProfile: "https://i.pravatar.cc/150?img=20",
    shareCount: 1850,
    isFollowed: true,
  },
];

var allReels = document.querySelector(".all-reels");

function addData() {
  var sum = "";

  reels.forEach(function (elem, idx) {
    sum =
      sum +
      `<div class="reel">
          <video autoplay loop ${elem.isMuted ? "muted" : ""} src="${elem.video}"></video>
          <div id=${idx} class="mute">${elem.isMuted?'<i class="ri-volume-mute-fill"></i>':'<i class="ri-volume-up-line"></i>'}</div>
          <div class="bottom">
            <div class="user">
              <img src="${elem.userProfile}" alt="">
              <h4>${elem.username}</h4>
              <button id=${idx} class="follow">${elem.isFollowed ? "Unfollow" : "Follow"}</button>
            </div>
            <h3>${elem.caption}</h3>
          </div>

          <div class="right">

            <div id=${idx} class="like">
              <h4 class="l-icon">${elem.isLiked ? '<i class="love ri-heart-3-fill"></i>' : '<i class="ri-heart-3-line"></i>'}</h4>
              <h6>${elem.likeCount}</h6>
            </div>

            <div class="comment">
              <h4 class="c-icon"><i class="ri-chat-3-line"></i></h4>
              <h6>${elem.commentCount}</h6>
            </div>

            <div class="share">
              <h4 class="s-icon"><i class="ri-share-forward-line"></i></h4>
              <h6>${elem.shareCount}</h6>
            </div>

            <div class="menu">
              <h4 class="m-icon"><i class="ri-more-2-fill"></i></h4>
            </div>
          </div>
        </div>`;
  });

  allReels.innerHTML = sum;
}

addData();

allReels.addEventListener("click", function (dets) {
  // for like count

  if (dets.target.className == "like") {
    if (!reels[dets.target.id].isLiked) {
      reels[dets.target.id].likeCount++;
      reels[dets.target.id].isLiked = true;
    } else {
      reels[dets.target.id].likeCount--;
      reels[dets.target.id].isLiked = false;
    }
    addData();
  }

  // for follow or unfollow

  if (dets.target.className == "follow") {
    if (!reels[dets.target.id].isFollowed) {
      reels[dets.target.id].isFollowed = true;
    } else {
      reels[dets.target.id].isFollowed = false;
    }
    addData();
  }
  
  // for mute

    if (dets.target.className == "mute") {
      if (!reels[dets.target.id].isMuted) {
         reels[dets.target.id].isMuted = true;
      } else {
        reels[dets.target.id].isMuted = false;
      }
      addData();
    }
});