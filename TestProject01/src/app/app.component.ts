import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DxButtonModule, DxTreeListModule } from 'devextreme-angular';
import { DxTextBoxTypes } from 'devextreme-angular/ui/text-box';
import { DxTreeListTypes } from 'devextreme-angular/ui/tree-list';
import { Employee } from './employee.model';
import { EmployeeService } from './app.service';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, DxButtonModule,DxTreeListModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})


export class AppComponent implements OnInit {
  title = 'TestProject01';
  chooseMode: NonNullable<DxTreeListTypes.ColumnChooser['mode']> = 'select';
  // columnChooserModes: { key: DxTreeListTypes.ColumnChooser['mode'], name: string }[] = [{
  //   key: 'dragAndDrop',
  //   name: 'Drag and drop',
  // }, {
  //   key: 'select',
  //   name: 'Select',
  // }];
  // columnChooserModes[1].key:NonNullable<DxTreeListTypes.ColumnChooser['mode']> = 'select';

  editOnKeyPress = true;
  enterKeyAction: DxTreeListTypes.EnterKeyAction = 'moveFocus';
  enterKeyDirection: DxTreeListTypes.EnterKeyDirection = 'column';
  public employees: Employee[] = [];
  private parentIds: Set<number> = new Set();

  public componentID :string[];
  public statusesData: string[];
  mobilePhoneHeader = (cellElement: any) => {
    cellElement.innerHTML = 'Mobile phone <span style="margin-left:6px;color:#337ab7;">&#9998;</span>';
  };


    constructor(private employeeService: EmployeeService) {
    this.componentID = ['','001','002'];
    this.statusesData = [
      'Not Started',
      'Need Assistance',
      'In Progress',
      'Deferred',
      'Completed',
    ];
  }

  async ngOnInit() {
    this.employees = await this.employeeService.loadAll();
    this.parentIds = new Set(
      this.employees.filter(e => e.parentId !== 0).map(e => e.parentId!)
    );
  }

  setStatusValue = (newData: any, value: any) => {
    newData.Status = value;
    newData.State = value;
    this.updateDescendantsState(newData.id, value);
  };

  private updateDescendantsState(parentId: number, state: string) {
    this.employees
      .filter(e => e.parentId === parentId)
      .forEach(child => {
        child.State = state;
        this.updateDescendantsState(child.id, state);
      });
  }

  async onStatusSaved(e: any) {
    await this.employeeService.saveAll(this.employees);
    e.component.refresh();
  }

  async resetData() {
    this.employees = await this.employeeService.reset();
    this.parentIds = new Set(
      this.employees.filter(e => e.parentId !== 0).map(e => e.parentId!)
    );
  }

  onEditorPreparing(e: any) {
    // Status 列：父节点不可编辑（显示为文本），叶子节点可编辑（下拉菜单）
    if (e.dataField === 'Status' && e.row && this.parentIds.has(e.row.data.id)) {
      e.cancel = true;
    }
  }

  onFocusedCellChanging(e: any) {
    e.isHighlighted = true;
  }

  helloWorld() {
    alert('Hello DevExtreme!');
  }
}
