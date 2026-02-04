interface Numb { 
  add(a: number, b: number): number
  multiply(a: number, b: number): number 
} 
const numb: Numb = {
  add(a, b) {
    return a + b;
  },
  multiply(a, b) {
    return a * b;
  }
};
export default numb
