// Firebase config (Firebase Console मधून). अक्षरे स्क्रीनशॉटशी पुन्हा तपासा.
var CFG={apiKey:"AIzaSyD7V_tGzJTncvhihuPl4A_LZ9AqBFQ9vLQ",authDomain:"anusaya-institute.firebaseapp.com",projectId:"anusaya-institute",storageBucket:"anusaya-institute.firebasestorage.app",messagingSenderId:"330564003692",appId:"1:330564003692:web:ac6e79170adea001f7b549"};
firebase.initializeApp(CFG);
var auth=firebase.auth(),db=firebase.firestore();
var PHONE='9764047804';
var COURSES=['English टायपिंग 30/40','मराठी टायपिंग','MS Office','Excel (Basic ते Advance)','AI कोर्स आणि स्मार्ट स्किल'];
function $(i){return document.getElementById(i)}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function mail(m){return String(m).replace(/\D/g,'')+'@anusaya.app'}
function fillCourses(id){$(id).innerHTML=COURSES.map(function(c){return '<option>'+c+'</option>'}).join('')}
function safeUrl(u){return /^https:\/\//.test(u)?u:''}
