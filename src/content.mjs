import fs from 'node:fs';
export const github = 'https://github.com/reverieach/rhine-lab-art';
export const blogURL = 'https://blog.chaojisizhu.com/blog/';
export const brand = 'RHINE LAB';
export const slogan = 'The shape of a dream.';
export const posts = JSON.parse(fs.readFileSync(new URL('./blog-posts.json',import.meta.url)));
const caps = {
  'infinity': 'Time bends back without taking us to the same place. Each return carries what the last one left behind.',
  'shebude': 'A notebook, a piece of candy, a pair of shoes. Saving them for later was another way of letting them go.',
  'gemi-hakimi': 'At three in the morning, the cursor is still blinking. An unreasonably affectionate ode to the machine on the other side.',
  'mask-and-self': 'What begins as a way to face the world slowly starts facing it for you. Who is left when the mask comes off?',
  'blaze-protocol-guide': 'Beneath the match lies a quieter exchange of packets. Follow a Battlefield 1 session from login to the heartbeat that keeps it alive.',
  'leather-jacket-and-island': 'A napkin sketch becomes a computing empire. Even at the scale of four trillion dollars, a person can still end up on an island.',
  'hello-world': 'After years away, a small corner of the web opens again. This is the first light through the door.'
};
const blues = ['a6c6fa','a5bde0','b5bcf7','95adce','75a7e6','899fce','aecbec'];
export const studies = posts.map((post,i) => {
  const thumbnail = '/assets/blog/' + post.slug + '.jpg';
  if (!caps[post.slug]) throw Error('Missing exhibit text: '+post.slug);
  return {id:post.slug, slug:post.slug, name:post.label, description:caps[post.slug], uiColor:blues[i%blues.length],
    tags:'', clientName:'CHAOJISIZHU', completionDate:new Date(post.published).toISOString(), priority:i+1,
    projectURL:post.url, projectLogo:{url:'/assets/daily/wordmark.png',width:400,height:200},
    video:{url:thumbnail,thumbnail}};
});
