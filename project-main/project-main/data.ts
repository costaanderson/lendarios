
import { Shirt } from './types';

// Common backup image URL used in the original HTML
const BACKUP_IMG = "https://lh3.googleusercontent.com/aida-public/AB6AXuDezpodBGXJ7y6CMb2ycT5jgwU2_tl2MhV3s5sgL55Z4UIb7GZHYcMzYoqqcQ0ip4qyKLm6XLxFnI6I901NenwbF-3567fE0cLrQwF44fCJGQ3H4HCjrGCKSDJfIFq6u19ABNNWsuJojM-tAeWD_xxQFGGsKC541quASy2V6vn7AH6eCnGHz5jFYfxhvGWdzBJVx6SaT4RbIyVXcGIrvS_D-CiSNPfl6nY9e6IvyDiDiQS6Gzve5MIoY3FYYG-1ZdK8vTs1EJ1xTuVV";

export const shirts: Shirt[] = [
  {
    id: '1',
    name: 'Brasil 2002 Home',
    category: 'National Team',
    isImported: false,
    media: [
      { type: 'image', url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDPcwBjKjtM5k1_XGc-I6U39WLzh7FDfiBer_YyWdJGM2LsLDgZmeX5SgyWDJI7AllB3iEMszj3691OEzFTgLANfLioyzFPhAs0HYnJOGXwudgIf062p9lgTRUUl2aiHiESLim23MvBG6eW4hPdc2HcU12XJ3mQjOUaCPVcvgPrf_0ccb-3mLdZMWUiKAJ3a_MoloR7YvVTldvFVUh-Uo7zqhl49n7aQQqzNzujJPHoUYBGyAnLxsTBSltA6YDxjdUBwjtd4_TzEVSy" },
      { type: 'image', url: BACKUP_IMG },
      { type: 'video', url: "https://assets.mixkit.co/videos/preview/mixkit-professional-soccer-player-juggling-the-ball-in-a-stadium-49830-large.mp4" }
    ]
  },
  {
    id: '2',
    name: 'Man United 2008 Away',
    category: 'Premier League',
    isImported: true,
    media: [
      { type: 'image', url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDSKtRICBMeXC3r6zZrbbttEaUuKzf8e9WRSOaU4jmmm7AWdATuDoSW6WhIwE6YeyM7rfV9e82cg_KIRvV4Gh8GoDtVqj857dMmb8-1xyjY_U6EvXB85OD2lqOubjtimvIgIvGYSRpATtM42s14IBcfWYP76S_HY32XfIS-egLfGelTHDibe2GuisD7FBedjaY-UYn_JGRUsUhr-_YwdrFH7mUN6p_1GugJMyzl3iXWw8YUhs50dfvA4vV97BweYOt9vGEf5ZkIa0jT" },
      { type: 'image', url: BACKUP_IMG }
    ]
  },
  {
    id: '3',
    name: 'Real Madrid 2014 Home',
    category: 'La Liga',
    isImported: true,
    media: [
      { type: 'image', url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDHhHwQ8wZnudglYD9QEDHTqd-Ogu6A-mlam5k9u5NRB38cxat3xdAgbxB2Ced46S-hkxz_fMcNeOC49WD0Z2V2mh-SY2k4BWY2r4cdo4np0DGlFa3KdVOZNrnBLVhrGQX9Rt0HX5ff2Uve7ZSboLOjSjHr8R_kmYfqqwqnQ14KSgawhfz47z7UJw0kE0OFia3evUL4q-43YSZj8Evd1bIaFWzDHwK0A8luQUlvbiiQD2qxLPMxmX--tQaaKRXwhH1ywmqfjZbYKIsc" },
      { type: 'image', url: BACKUP_IMG }
    ]
  },
  {
    id: '4',
    name: 'AC Milan 2007 Away',
    category: 'Serie A',
    isImported: true,
    media: [
      { type: 'image', url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCyJ3qslBhQdmULGGnVuWv6G0qz9JYYnPLkWvove-PeqUPnJzr5q28TyY_9b65XEQSskNTvysfp-8BssrmYqF7-QCgVuZfvJTYa2JFDwXVRQDBWh26v3N8M6A-JUHr_3EnUPOqKlBx8ue55HKfogNDZqnfWjdpf7n2N72usbar1p4aeQ9sLiXZPvHjyhVKw1102JVo4t-Dg_rNHrhfORHW_SBJZECgqDBoAjK4kGuRBcGU-0RQG0Oc4pg6B0pkOkTv0EOatF2m8fySp" },
      { type: 'image', url: BACKUP_IMG },
      { type: 'image', url: BACKUP_IMG }
    ]
  },
  {
    id: '5',
    name: 'Argentina 1986 Home',
    category: 'National Team',
    isImported: false,
    media: [
      { type: 'image', url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAoOusiLzCzWNKVE5W3s9HxGGRHJR8F9Og2v6lUW9tnyrX3tvOd6BS2lKzK9l8u2RpYV6BR3gmdrr6DQNBL0gyRWjdPd2dGF82soRyblzmdF6Y--1eXWjUCRdwch4e3kxl5vZt67aJNdKmJhJEdBQem1tiTvGVVFDve10TiRgXWyVL1_bvMYg8no4WZntMQqJjnjlJhAedOnIOEX9RYvLvfW3HiI6W8TVQk6ybqwGDaeal9oC62IB6Ga1ztm4kNk9-8wKQlSo1tTpu_" }
    ]
  },
  {
    id: '6',
    name: 'Liverpool 2019 Home',
    category: 'Premier League',
    isImported: true,
    media: [
      { type: 'image', url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBpZAebolWqoCvK1giTR-_cxScivcLMQ1g3px6v4CoOz8BkN_3FbBHB3v8vQOtPY2Jq96jyZ6q2tqlI79vjrfVHX-U-uiZmFTh32SFwEN9WjoCOQIZ-ClixCTeEuzO2kGIBeMUCLd5C57qpxEV5vpNwQtf2Zsfcq-ab9847CwUf9vPTpPp6lcbBR01nPDtu5sHWXETiTh-p5UcAwRAsaNF2XBnSiBwFLypx7NwKldXyiBeXm4HlwNj0qaG7evDnVL3rMDIsy8cstWY-" },
      { type: 'image', url: BACKUP_IMG }
    ]
  },
  {
    id: '7',
    name: 'Barcelona 2009 Home',
    category: 'La Liga',
    isImported: true,
    media: [
      { type: 'image', url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCoJjnne2es3ym7vmJkEXOvuOeLA5mzbcw_iUUN88YBwzc884iVHubdQifqy3n0sWebjPIZvuxOK3ilEaFVMBOtlbDuX6o55DejJl-21xCh8kU7chJQJlOkU7BFUSuNtpo7OmkEdV7iBLVn9BKS5eiNM7JgV3WdmT7NJrE9909EHeJhOlAj3jVsXHrv_gpW5zPy6JwYNNnhSOjUM6ew0fYdmOnTrD79yYM4-vZf1kgGrnKtw8VyrCJgrPn10DSOnuywmwE-Vv3cBi03" }
    ]
  },
  {
    id: '8',
    name: 'Inter Milan 2010 Home',
    category: 'Serie A',
    isImported: true,
    media: [
      { type: 'image', url: "https://lh3.googleusercontent.com/aida-public/AB6AXuC8-1ml0fOJSMN07W4i20_9_n-G1pGw8tGuNGCC0zhdWStxPO9K6W4VZG1RWI3owjwgsLsEnqqjvfKVO6yNwGpAyB9Ad-zIzQh6PRR87OJYqEyBtQjjsN7KDQz-ve7nqEgLeF-u3yH0pF-HjIlS7pZv27yyVKb_EnMPeI5oAk6y1v4sTq1nuBIXTqVich2sKd_p8uswdvOP2a7qVkscnbnvK4LIAbsZQgBhrP1iIbzZgW-0Mj0LAIkDWG-hb97v2kuQ-LW_TP2bN_EF" }
    ]
  }
];
