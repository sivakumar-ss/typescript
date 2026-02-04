function Lab13T2(){
class Student {
  public name: string;
  private rollNo: number;

  constructor(name: string, rollNo: number) {
    this.name = name;
    this.rollNo = rollNo;
  }

  showRollNo() {
    console.log(this.rollNo);
  }
}

const student2 = new Student("ssk", 101);

console.log(student2.name);

student2.showRollNo();
}
export default Lab13T2