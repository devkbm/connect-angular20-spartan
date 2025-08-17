import { Component, OnInit, inject, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { rxResource } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

import { ResponseList } from 'src/app/core/model/response-list';
import { GlobalProperty } from 'src/app/core/global-property';
import { getHttpOptions } from 'src/app/core/http/http-utils';


import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronDown } from '@ng-icons/lucide';
import { BrnMenuTrigger } from '@spartan-ng/brain/menu';
import { BrnSelectModule } from '@spartan-ng/brain/select';
import { HlmButtonModule } from '@spartan-ng/helm/button';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmMenuModule } from '@spartan-ng/helm/menu';
import { HlmSelectModule } from '@spartan-ng/helm/select';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { hlmMuted } from '@spartan-ng/helm/typography';
import {
    ColumnDef,
    ColumnFiltersState,
    createAngularTable,
    flexRenderComponent,
    FlexRenderDirective,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    PaginationState,
    SortingState,
} from '@tanstack/angular-table';
//import { ActionDropdown } from './action-dropdown';
//import { TableHeadSelection, TableRowSelection } from './selection-column';
//import { TableHeadSortButton } from './sort-header-button';


export interface Company {
  /**
   * 회사코드
   */
  companyCode: string | null;
  /**
   * 회사명
   */
  companyName: string | null;
  /**
   * 사업자등록번호
   */
  businessRegistrationNumber: string | null;
  /**
   * 법인번호
   */
  coporationNumber: string | null;
  /**
   * 대표자
   */
  nameOfRepresentative: string | null;
  /**
   * 설립일
   */
  establishmentDate: Date | null;
}

@Component({
  selector: 'app-company-grid',
  imports: [
    CommonModule,
    FlexRenderDirective,
    FormsModule,
    BrnMenuTrigger,
    HlmMenuModule,
    HlmButtonModule,
    NgIcon,
    HlmIcon,
    HlmInput,
    BrnSelectModule,
    HlmSelectModule,
    ...HlmTableImports,
  ],
  template: `
  <div class="border-border mt-4 block h-[18rem] w-full overflow-auto rounded-md border">
    <table hlmTable class="w-full">
      <thead hlmTHead>
        @for (headerGroup of _table.getHeaderGroups(); track headerGroup.id) {
          <tr hlmTr>
            @for (header of headerGroup.headers; track header.id) {
              <th hlmTh [attr.colSpan]="header.colSpan">
                @if (!header.isPlaceholder) {
                  <ng-container
                      *flexRender="header.column.columnDef.header; props: header.getContext(); let headerText"
                  >
                      <div [innerHTML]="headerText"></div>
                  </ng-container>
                }
              </th>
              }
          </tr>
        }
      </thead>

      <tbody hlmTBody class="w-full">
        @for (row of _table.getRowModel().rows; track row.id) {
          <tr hlmTr [attr.key]="row.id" [attr.data-state]="row.getIsSelected() && 'selected'">
            @for (cell of row.getVisibleCells(); track $index) {
              <td hlmTd>
                <ng-container *flexRender="cell.column.columnDef.cell; props: cell.getContext(); let cell">
                  <div [innerHTML]="cell"></div>
                </ng-container>
              </td>
            }
          </tr>
        } @empty {
          <tr hlmTr>
            <td hlmTd class="h-24 text-center" [attr.colspan]="_columns.length">No results.</td>
          </tr>
        }
      </tbody>
    </table>
  </div>
  `,
  styles: []
})
export class CompanyGridComponent {

  private http = inject(HttpClient);

  rowClicked = output<Company>();
  rowDoubleClicked = output<Company>();
  editButtonClicked = output<Company>();

  _data: Company[] = [];

  constructor() {
    this.gridResource.reload();
  }

  protected readonly _columns: ColumnDef<Company>[] = [
    {
      accessorKey: 'companyCode',
      id: 'companyCode',
      header: '회사코드',
      //header: () => flexRenderComponent(TableHeadSelection),
      //cell: () => flexRenderComponent(TableRowSelection),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'companyName',
      id: 'companyName',
      header: '회사명',
      enableSorting: false,
      enableHiding: false,
    },
    /*
    {
      accessorKey: 'status',
      id: 'status',
      header: 'Status',
      cell: (info) => `<span class="capitalize">${info.getValue<string>()}</span>`,
      enableSorting: false,
    },
    {
      accessorKey: 'email',
      id: 'email',
      header: () => flexRenderComponent(TableHeadSortButton, { inputs: { header: '' } }),
    },
    {
      accessorKey: 'amount',
      id: 'amount',
      header: '<div class="text-right">Amount</div>',
      enableSorting: false,
      cell: (info) => {
          const amount = parseFloat(info.getValue<string>());
          const formatted = new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
          }).format(amount);

          return `<div class="text-right">${formatted}</div>`;
      },
    },
    {
        id: 'action',
        enableHiding: false,
        cell: () => flexRenderComponent(ActionDropdown),
    },
    */
  ];

  protected readonly _table = createAngularTable<Company>(() => ({
    data: this.gridResource.value()?.data!,
    columns: this._columns,
    state: {
      //columnFilters: this._columnFilters(),
      //sorting: this._sorting(),
      //pagination: this._pagination(),
    },
    onColumnFiltersChange: (updater) => {
      //updater instanceof Function ? this._columnFilters.update(updater) : this._columnFilters.set(updater);
    },
    onSortingChange: (updater) => {
      //updater instanceof Function ? this._sorting.update(updater) : this._sorting.set(updater);
    },
    onPaginationChange: (updater) => {
      //updater instanceof Function ? this._pagination.update(updater) : this._pagination.set(updater);
    },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
        pagination: {
            pageSize: 5,
        },
    },
  }));

  /*
  columnDefs: ColDef[] = [
    {
      headerName: '',
      width: 40,
      cellStyle: {'text-align': 'center', 'padding': '0px', 'margin': '0px'},
      cellRenderer: ButtonRendererComponent,
      cellRendererParams: {
        onClick: this.onEditButtonClick.bind(this),
        label: '',
        iconType: 'form'
      }
    },
    {
      headerName: 'No',
      valueGetter: 'node.rowIndex + 1',
      width: 70,
      cellStyle: {'text-align': 'center'}
    },
    { headerName: '회사코드',       field: 'companyCode',                 width: 80 },
    { headerName: '회사명',         field: 'companyName',                 width: 100 },
    { headerName: '사업자등록번호',  field: 'businessRegistrationNumber',  width: 120 },
    { headerName: '법인번호',       field: 'coporationNumber',            width: 100 },
    { headerName: '대표자',         field: 'nameOfRepresentative',        width: 100 },
    { headerName: '설립일',         field: 'establishmentDate',           width: 100 }
  ];
  */

  /*
  getRowId: GetRowIdFunc<Company> = (params: GetRowIdParams<Company>) => {
    return params.data.companyCode!;
  };
  */

  gridQuery = signal<any>('');
  gridResource = rxResource({
    params: () => this.gridQuery(),
    stream: ({params}) => this.http.get<ResponseList<Company>>(
      GlobalProperty.serverUrl() + `/api/system/company`,
      getHttpOptions(params)
    )
  })

  /*
  rowClickedFunc(event: RowClickedEvent<Company>) {
    this.rowClicked.emit(event.data!);
  }

  rowDoubleClickedFunc(event: RowDoubleClickedEvent<Company>) {
    this.rowDoubleClicked.emit(event.data!);
  }

  onEditButtonClick(e: {event: PointerEvent, rowData: any}) {
    this.editButtonClicked.emit(e.rowData);
  }
    */

}

