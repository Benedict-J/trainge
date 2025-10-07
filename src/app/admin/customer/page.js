"use client";

import ChevronLeft from "@/components/Icons/ChevronLeft";
import ChevronRight from "@/components/Icons/ChevronRight";
import Setting from "@/components/Icons/Setting";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Image from "next/image";
import Plus from "@/components/Icons/Plus";
import DatePicker from "@/components/DatePicker";
import Schedule from "@/components/Schedule";

import { useState } from "react";

export default function CustomerPage() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [view, setView] = useState("月"); // 日, 週, 月, 時間表
  const [userName, setUserName] = useState("");

  const handlePrev = () => {
    if (view === "月") {
      setMonth((prev) => (prev === 0 ? 11 : prev - 1));
      if (month === 0) setYear((y) => y - 1);
    }
    // if week view → subtract 7 days logic later
  };

  const handleNext = () => {
    if (view === "月") {
      setMonth((prev) => (prev === 11 ? 0 : prev + 1));
      if (month === 11) setYear((y) => y + 1);
    }
  };

  return (
    <div className="bg-[#F5F5F5] font-(family-name:--font-noto) h-full overflow-auto pb-20">
      <Container className="h-[56px] flex justify-between items-center mt-10 mb-6">
        <div className="flex items-center justify-between w-[288px]">
          <div className="flex">
            <Image
              className="mr-2"
              src="/images/sidebar-icon.png"
              width={40}
              height={40}
            />
            <div className="text-[28px] text-[#292929] leading-[38px] font-bold">
              行事曆
            </div>
          </div>
          <div className="border border-[#7D7D7D] text-base text-[#7D7D7D] w-[66px] h-[42px] flex justify-center items-center rounded-2xl">
            今天
          </div>
        </div>

        <div>
          <div className="flex items-center gap-4">
            <IconButton onClick={handlePrev}>
              <ChevronLeft />
            </IconButton>
            <div className="text-xl font-bold">
              <span className="font-(family-name:--font-roboto)">{year}</span>年
              <span className="font-(family-name:--font-roboto)">{month}</span>
              月
            </div>
            <IconButton onClick={handleNext}>
              <ChevronRight />
            </IconButton>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <IconButton>
            <Setting />
          </IconButton>

          <Select
            value={view}
            onChange={(e) => setView(e.target.value)}
            MenuProps={{
              MenuListProps: {
                sx: {
                  borderRadius: 16,
                },
              },
            }}
            sx={{
              border: "1px solid #7D7D7D",
              borderRadius: "16px",
              width: 120,
            }}
          >
            <MenuItem value="日">日</MenuItem>
            <MenuItem value="週">週</MenuItem>
            <MenuItem value="月">月</MenuItem>
          </Select>

          <Button
            variant="contained"
            sx={{
              background: "#E6001F",
              borderRadius: "16px",
              width: "111px",
              height: "56px",
            }}
            endIcon={<Plus />}
          >
            建立
          </Button>
        </div>
      </Container>

      <Container className="flex gap-6">
        <div>
          <DatePicker />
          <Select
            value={userName}
            // renderValue={(selected) => {
            //   if (selected.length === 0) {
            //     return <span>User Name</span>;
            //   }

            //   return selected;
            // }}
            sx={{
              background: "white",
              border: "1px solid rgba(219, 219, 219, 1)",
              borderRadius: "16px",
              width: "100%",
            }}
          >
            <MenuItem disabled value="">
              User Name
            </MenuItem>
            <MenuItem>場館名稱Ａ</MenuItem>
            <MenuItem>場館名稱Ｂ</MenuItem>
          </Select>
        </div>

        <Schedule view={view} year={year} month={month} />
      </Container>
    </div>
  );
}
