function Greetuser(obj: { wish: string; title?: string }): string {
  const { wish, title } = obj;
  if(title){
    return title+wish
  }
  else{
    return wish
  }


}

export default Greetuser;
