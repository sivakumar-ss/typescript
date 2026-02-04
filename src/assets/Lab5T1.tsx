function Greet(obj: { wish: string; title?: string }): string {
  const { wish, title } = obj;

  return title ? wish + " " + title : wish;
}

export default Greet;
