import {posts} from '../posts'
export function GET(){
  return Response.json(posts.map(({url,title,tags,subtitle,date,plain})=>({url,title,tags:tags.join(', '),subtitle,date,plain})))
}
