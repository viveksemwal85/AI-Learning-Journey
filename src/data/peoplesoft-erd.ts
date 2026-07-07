export interface PeopleSoftColumn {
  name: string;
  type: string;
  key?: "PK" | "FK";
  description: string;
}

export interface PeopleSoftTable {
  name: string;
  label: string;
  role: "main" | "reference";
  description: string;
  columns: PeopleSoftColumn[];
}

export const peopleSoftErdTables: PeopleSoftTable[] = [
  {
    name: "PS_JOB",
    label: "Job Data",
    role: "main",
    description:
      "Stores each employee job assignment over time. One person can have multiple employment records (EMPL_RCD) and effective-dated rows.",
    columns: [
      { name: "EMPLID", type: "CHAR(11)", key: "PK", description: "Employee ID" },
      { name: "EMPL_RCD", type: "NUMBER", key: "PK", description: "Employment record number" },
      { name: "EFFDT", type: "DATE", key: "PK", description: "Effective date" },
      { name: "EFFSEQ", type: "NUMBER", key: "PK", description: "Effective sequence" },
      { name: "DEPTID", type: "CHAR(10)", key: "FK", description: "Department ID → PS_DEPT_TBL" },
      { name: "LOCATION", type: "CHAR(10)", key: "FK", description: "Location code → PS_LOCATION_TBL" },
      { name: "JOBCODE", type: "CHAR(6)", description: "Job code" },
      { name: "POSITION_NBR", type: "CHAR(8)", description: "Position number" },
      { name: "HR_STATUS", type: "CHAR(1)", description: "Active / inactive status" },
    ],
  },
  {
    name: "PS_DEPT_TBL",
    label: "Department",
    role: "reference",
    description:
      "Reference table for organizational departments. PS_JOB looks up department name and manager through DEPTID.",
    columns: [
      { name: "SETID", type: "CHAR(5)", key: "PK", description: "Set ID (business unit grouping)" },
      { name: "DEPTID", type: "CHAR(10)", key: "PK", description: "Department ID" },
      { name: "EFFDT", type: "DATE", key: "PK", description: "Effective date" },
      { name: "DESCR", type: "CHAR(30)", description: "Department description" },
      { name: "MANAGER_ID", type: "CHAR(11)", description: "Department manager EMPLID" },
      { name: "COMPANY", type: "CHAR(3)", description: "Company code" },
    ],
  },
  {
    name: "PS_LOCATION_TBL",
    label: "Location",
    role: "reference",
    description:
      "Reference table for work locations. PS_JOB stores only the location code; address details live here.",
    columns: [
      { name: "SETID", type: "CHAR(5)", key: "PK", description: "Set ID" },
      { name: "LOCATION", type: "CHAR(10)", key: "PK", description: "Location code" },
      { name: "EFFDT", type: "DATE", key: "PK", description: "Effective date" },
      { name: "DESCR", type: "CHAR(30)", description: "Location description" },
      { name: "COUNTRY", type: "CHAR(3)", description: "Country code" },
      { name: "STATE", type: "CHAR(6)", description: "State or province" },
      { name: "CITY", type: "CHAR(30)", description: "City name" },
    ],
  },
];

export const peopleSoftErdMermaid = `erDiagram
    PS_JOB }o--|| PS_DEPT_TBL : "DEPTID"
    PS_JOB }o--|| PS_LOCATION_TBL : "LOCATION"

    PS_JOB {
        CHAR EMPLID PK
        NUMBER EMPL_RCD PK
        DATE EFFDT PK
        NUMBER EFFSEQ PK
        CHAR DEPTID FK
        CHAR LOCATION FK
        CHAR JOBCODE
        CHAR POSITION_NBR
        CHAR HR_STATUS
    }

    PS_DEPT_TBL {
        CHAR SETID PK
        CHAR DEPTID PK
        DATE EFFDT PK
        CHAR DESCR
        CHAR MANAGER_ID
        CHAR COMPANY
    }

    PS_LOCATION_TBL {
        CHAR SETID PK
        CHAR LOCATION PK
        DATE EFFDT PK
        CHAR DESCR
        CHAR COUNTRY
        CHAR STATE
        CHAR CITY
    }`;

export const peopleSoftErdRelationships = [
  {
    from: "PS_JOB",
    to: "PS_DEPT_TBL",
    keys: "DEPTID (+ SETID, EFFDT for effective dating)",
    cardinality: "Many job rows → one department",
  },
  {
    from: "PS_JOB",
    to: "PS_LOCATION_TBL",
    keys: "LOCATION (+ SETID, EFFDT for effective dating)",
    cardinality: "Many job rows → one location",
  },
];
