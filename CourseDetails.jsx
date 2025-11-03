import React, { useContext, useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import Loading from '../../Components/Student/Loading'
import { assets } from '../../assets/assets'
import humanizeDuration from 'humanize-duration'
import Footer from '../../Components/Student/Footer'
import YouTube from 'react-youtube'

const CourseDetails = () => {
  const { id } = useParams()
  const [courseData, setCourseData] = useState(null)
  const [openSections, setOpenSections] = useState({})
  const [isAlreadyEnrolled, setIsAlreadyEnrolled] = useState(false)
  const [playerData, setPlayerData] = useState(null)

  const {
    allCourses,
    calculateRating,
    calculateNoofLectures,
    calculateCourseDuration,
    calculateChapterTime,
    currency,
  } = useContext(AppContext)

  const fetchCourseData = async () => {
    const findCourse = allCourses.find((course) => course._id === id)
    setCourseData(findCourse)
  }

  useEffect(() => {
    fetchCourseData()
  }, [allCourses])

  const toggleSection = (index) => {
    setOpenSections((prev) => ({
      ...prev,
      [index]: !prev[index],
    }))
  }

  return courseData ? (
    <>
      <div className="relative flex flex-col-reverse lg:flex-row gap-8 lg:gap-12 items-center justify-between lg:px-28 md:px-16 sm:px-10 px-6 lg:pt-32 md:pt-28 sm:pt-24 pt-20 pb-16 text-left">
        {/* Gradient background */}
        <div className="absolute top-0 left-0 w-full h-[500px] sm:h-[550px] md:h-[600px] z-[-1] bg-gradient-to-b from-cyan-100/70 to-white"></div>

        {/* Text Content */}
        <div className="w-full max-w-2xl z-10 text-gray-600">
          <h1 className="lg:text-5xl md:text-4xl text-3xl font-bold text-gray-900 leading-tight">
            {courseData.courseTitle}
          </h1>
          <p
            className="pt-6 md:text-lg text-base leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: courseData.courseDescription.slice(0, 200),
            }}
          ></p>

          {/* Ratings + Students */}
          <div className="flex flex-wrap items-center gap-2 pt-3 pb-1 text-sm">
            <p>{calculateRating(courseData)}</p>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <img
                  key={i}
                  src={
                    i < Math.floor(calculateRating(courseData))
                      ? assets.star
                      : assets.star_blank
                  }
                  alt=""
                  className="w-3.5 h-3.5"
                />
              ))}
            </div>
            <p className="text-blue-600 p-1">
              ({courseData.courseRatings.length}{' '}
              {courseData.courseRatings.length > 1 ? 'ratings' : 'rating'})
            </p>
            <p>
              {courseData.enrolledStudents.length}{' '}
              {courseData.enrolledStudents.length > 1
                ? 'students'
                : 'student'}
            </p>
          </div>

          <p className="text-sm">
            Course by{' '}
            <span className="text-blue-600 underline">Malik Oman</span>
          </p>

          {/* Course Structure */}
          <div className="pt-8 text-gray-800">
            <h2 className="text-xl font-semibold">Course Structure</h2>
            <div className="pt-5">
              {courseData.courseContent.map((chapter, index) => (
                <div
                  key={index}
                  className="border border-gray-300 bg-white mb-2 rounded"
                >
                  <div
                    className="flex items-center justify-between px-4 py-3 cursor-pointer select-none"
                    onClick={() => toggleSection(index)}
                  >
                    <div className="flex items-center gap-2">
                      <img
                        className={`transform transition-transform ${
                          openSections[index] ? 'rotate-180' : ''
                        }`}
                        src={assets.down_arrow_icon}
                        alt="arrow icon"
                      />
                      <p className="font-medium md:text-base text-sm">
                        {chapter.chapterTitle}
                      </p>
                    </div>
                    <p className="text-xs sm:text-sm md:text-base">
                      {chapter.chapterContent.length} lecture -{' '}
                      {calculateChapterTime(chapter)}
                    </p>
                  </div>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openSections[index] ? 'max-h-96' : 'max-h-0'
                    }`}
                  >
                    <ul className="list-disc md:pl-10 pl-4 pr-4 py-2 text-gray-600 border-t border-gray-300">
                      {chapter.chapterContent.map((lecture, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 py-1"
                        >
                          <img
                            src={assets.play_icon}
                            alt="play icon"
                            className="w-4 h-4 mt-1"
                          />
                          <div className="flex items-center justify-between w-full text-gray-800 text-xs sm:text-sm md:text-base">
                            <p>{lecture.lectureTitle}</p>
                            <div className="flex gap-2">
                              {lecture.isPreviewFree && (
                                <p
                                  onClickCapture={() =>
                                    setPlayerData({
                                      videoId: lecture.lectureUrl
                                        .split('/')
                                        .pop(),
                                    })
                                  }
                                  className="text-blue-500 cursor-pointer"
                                >
                                  Preview
                                </p>
                              )}
                              <p>
                                {humanizeDuration(
                                  lecture.lectureDuration * 60 * 1000,
                                  { units: ['h', 'm'] }
                                )}
                              </p>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Course Description */}
          <div className="py-14 text-sm md:text-base">
            <h3 className="text-xl font-semibold text-gray-800">
              Course Description
            </h3>
            <p
              className="pt-4 prose prose-gray prose-lg max-w-none leading-relaxed text-gray-700
               [&>p]:mb-4 [&>h4]:text-lg [&>h4]:font-semibold [&>h4]:mt-6 [&>h4]:mb-2
               [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:space-y-2
               [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:space-y-2
               [&>a]:text-blue-600 [&>a]:underline hover:[&>a]:text-blue-800
               [&>strong]:font-semibold
               [&>blockquote]:border-l-4 [&>blockquote]:border-blue-500 [&>blockquote]:pl-4 [&>blockquote]:italic"
              dangerouslySetInnerHTML={{
                __html: courseData.courseDescription,
              }}
            ></p>
          </div>
        </div>

        {/* Sidebar Card */}
        <div
          className="absolute top-20 
                left-1/2 -translate-x-1/2   
                lg:left-auto lg:translate-x-0 lg:right-10 
                w-[95%] sm:w-[80%] md:w-[70%] lg:w-[400px] xl:w-[450px]
                bg-white rounded-3xl overflow-hidden 
                shadow-[0_15px_50px_rgba(0,0,0,0.25)] 
                border border-gray-200 z-10"
        >
          {playerData ? (
            <YouTube
              videoId={playerData.videoId}
              opts={{
                playerVars: {
                  autoplay: 1,
                },
              }}
              iframeClassName="w-full aspect-video"
            />
          ) : (
            <img
              src={courseData.courseThumbnail}
              alt="course thumbnail"
              className="w-full h-56 sm:h-72 md:h-80 lg:h-64 xl:h-72 object-cover"
            />
          )}

          {/* Content */}
          <div className="p-5 sm:p-6 md:p-8 lg:p-10 space-y-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <img
                src={assets.time_left_clock_icon}
                alt="time left clock icon"
                className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 opacity-80"
              />
              <p className="text-red-500 text-sm sm:text-base md:text-lg lg:text-xl">
                <span className="font-bold">5 days</span> left at this
                price!
              </p>
            </div>

            {/* Pricing */}
            <div className="flex flex-wrap gap-2 items-center pt-2">
              <p className="text-gray-800 text-2xl sm:text-3xl md:text-4xl font-semibold">
                {currency}{' '}
                {(
                  courseData.coursePrice -
                  (courseData.discount * courseData.coursePrice) / 100
                ).toFixed(2)}
              </p>
              <p className="text-sm sm:text-base md:text-lg text-gray-500 line-through">
                {currency}
                {courseData.coursePrice}
              </p>
              <p className="text-sm sm:text-base md:text-lg text-gray-500">
                {courseData.discount}% off
              </p>
            </div>

            {/* Course Meta */}
            <div className="flex flex-wrap items-center text-xs sm:text-sm md:text-base gap-3 pt-2 md:pt-4 text-gray-500">
              <div className="flex items-center gap-1">
                <img src={assets.star} alt="star icon" />
                <p>{calculateRating(courseData)}</p>
              </div>
              <div className="h-4 w-px bg-gray-500/40"></div>

              <div className="flex items-center gap-1">
                <img src={assets.time_clock_icon} alt="clock icon" />
                <p>{calculateCourseDuration(courseData)}</p>
              </div>
              <div className="h-4 w-px bg-gray-500/40"></div>

              <div className="flex items-center gap-1">
                <img src={assets.time_clock_icon} alt="clock icon" />
                <p>{calculateNoofLectures(courseData)} lessons</p>
              </div>
            </div>

            {/* Enroll Button */}
            <button className="mt-4 md:mt-6 w-full py-3 rounded bg-blue-600 text-white font-medium cursor-pointer">
              {isAlreadyEnrolled ? 'Already Enrolled' : 'Enroll Now'}
            </button>

            {/* Benefits */}
            <div className="pt-6">
              <p className="md:text-xl text-lg font-medium text-gray-800">
                What's in the course?
              </p>
              <ul className="ml-4 pt-2 text-xs sm:text-sm md:text-base list-disc text-gray-500 space-y-1">
                <li>Lifetime access with free updates.</li>
                <li>Step-by-step, hands-on project guidance.</li>
                <li>Downloadable resources and source code.</li>
                <li>Quizzes to test your knowledge.</li>
                <li>Certificate of completion.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  ) : (
    <Loading />
  )
}

export default CourseDetails
